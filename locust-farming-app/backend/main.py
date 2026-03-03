from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import text
from datetime import timedelta

from database import Base, engine, get_db
from models import User, Container
from schemas import (
    UserCreate,
    UserUpdate,
    UserResponse,
    Token,
    ChangePasswordRequest,
    ContainerCreate,
    ContainerUpdate,
    ContainerDataUpdate,
    ContainerDataResponse,
    ContainerResponse,
)
from crud import (
    get_user_by_email,
    create_user,
    update_user,
    create_container,
    get_container_by_id,
    get_containers_by_admin,
    update_container,
    get_container_data,
    update_container_data,
)
from auth import (
    verify_password,
    hash_password,
    create_access_token,
    get_current_user,
    require_admin,
    ACCESS_TOKEN_EXPIRE_MINUTES,
)


def _ensure_user_schema_columns() -> None:
    with engine.begin() as connection:
        role_selected_column = connection.execute(
            text("SHOW COLUMNS FROM users LIKE 'role_selected'")
        ).first()
        if role_selected_column is None:
            connection.execute(
                text("ALTER TABLE users ADD COLUMN role_selected BOOLEAN NOT NULL DEFAULT FALSE")
            )

        two_factor_column = connection.execute(
            text("SHOW COLUMNS FROM users LIKE 'two_factor_enabled'")
        ).first()
        if two_factor_column is None:
            connection.execute(
                text("ALTER TABLE users ADD COLUMN two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE")
            )


def _ensure_container_data_schema_columns() -> None:
    with engine.begin() as connection:
        target_light_column = connection.execute(
            text("SHOW COLUMNS FROM container_data LIKE 'target_light_level'")
        ).first()
        if target_light_column is None:
            connection.execute(
                text("ALTER TABLE container_data ADD COLUMN target_light_level FLOAT NULL")
            )

        humidifier_column = connection.execute(
            text("SHOW COLUMNS FROM container_data LIKE 'humidifier_status'")
        ).first()
        if humidifier_column is None:
            connection.execute(
                text("ALTER TABLE container_data ADD COLUMN humidifier_status BOOLEAN NOT NULL DEFAULT FALSE")
            )


Base.metadata.create_all(bind=engine)
_ensure_user_schema_columns()
_ensure_container_data_schema_columns()

app = FastAPI(
    title="Locust Farm Management API",
    description="Web and mobile shared backend",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    existing = get_user_by_email(db, email=user.email)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

    new_user = create_user(db, user)
    return new_user


@app.post("/token", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = get_user_by_email(db, email=form_data.username)
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive",
        )

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(data={"sub": user.email}, expires_delta=access_token_expires)
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/users/me", response_model=UserResponse)
async def read_current_user(current_user: User = Depends(get_current_user)):
    return current_user


@app.put("/users/me", response_model=UserResponse)
async def update_current_user(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if user_update.role is not None and user_update.role != current_user.role and current_user.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can change roles",
        )

    updated_user = update_user(db, current_user.id, user_update)
    if not updated_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    return updated_user


@app.post("/users/me/change-password", status_code=status.HTTP_200_OK)
async def change_password(
    req: ChangePasswordRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_password(req.current_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect",
        )

    current_user.hashed_password = hash_password(req.new_password)
    db.commit()
    return {"message": "Password updated successfully"}


@app.post("/containers", response_model=ContainerResponse, status_code=status.HTTP_201_CREATED)
async def create_new_container(
    container: ContainerCreate,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    return create_container(db, container, admin_user.id)


@app.get("/containers", response_model=list[ContainerResponse])
async def list_containers(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role == "ADMIN":
        return get_containers_by_admin(db, current_user.id)
    return current_user.assigned_containers


@app.get("/containers/{container_id}", response_model=ContainerResponse)
async def get_container(container_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db_container = get_container_by_id(db, container_id)
    if not db_container:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Container not found")

    if current_user.role == "ADMIN":
        if db_container.created_by != current_user.id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
    else:
        if not any(worker.id == current_user.id for worker in db_container.workers):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")

    return db_container


@app.put("/containers/{container_id}", response_model=ContainerResponse)
async def update_container_endpoint(
    container_id: int,
    container_update: ContainerUpdate,
    admin_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    db_container = get_container_by_id(db, container_id)
    if not db_container:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Container not found")

    if db_container.created_by != admin_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")

    updated = update_container(db, container_id, container_update)
    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Container not found")
    return updated


@app.get("/containers/{container_id}/data", response_model=ContainerDataResponse)
async def get_container_data_endpoint(
    container_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get operational data for a container available to current user.

    Auto-generates realistic sensor values on each call to simulate live sensors.
    Generates alert conditions based on container name:
    - "Production" containers: Warning state
    - "Lab Unit A" containers: Critical state
    - Others: Normal state
    """
    from datetime import datetime
    import random

    db_container = get_container_by_id(db, container_id)
    if not db_container:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Container not found")

    if current_user.role == "ADMIN":
        if db_container.created_by != current_user.id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
    else:
        if not any(worker.id == current_user.id for worker in db_container.workers):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")

    # Get or create container data
    data = get_container_data(db, container_id)
    if not data:
        data = update_container_data(db, container_id, ContainerDataUpdate())

    # Generate values based on container state
    container_name = db_container.name.lower()

    if "production" in container_name:
        # Production: WARNING state (values at edge of warning zone)
        temperature = round(random.uniform(18, 22), 1)  # Below optimal 20-30
        humidity = round(random.uniform(35, 42), 1)      # Below warning zone 40-80
        luminosity = round(random.uniform(250, 320), 1)  # Below warning zone 300-900

    elif "lab unit a" in container_name:
        # Lab Unit A: CRITICAL state (values outside safe range)
        temperature = round(random.choice([random.uniform(12, 15), random.uniform(32, 38)]), 1)  # Below 15 or above 35
        humidity = round(random.choice([random.uniform(10, 19), random.uniform(95, 100)]), 1)    # Below 20 or above 95
        luminosity = round(random.choice([random.uniform(50, 99), random.uniform(950, 1050)]), 1)  # Below 100 or above 1000

    else:
        # Normal state: Optimal values
        base_temp = 24
        temp_variation = random.gauss(0, 1.5)
        temperature = round(max(15, min(35, base_temp + temp_variation)), 1)

        base_humidity = 65
        hum_variation = random.gauss(0, 3)
        humidity = round(max(20, min(100, base_humidity + hum_variation)), 1)

        luminosity = round(random.uniform(400, 900), 1)

    # Update the container data with new values
    update = ContainerDataUpdate(
        temperature=temperature,
        humidity=humidity,
        light_level=luminosity,
        heater_status=temperature < 22,
        fan_status=temperature > 28,
        light_status=luminosity > 500,
        humidifier_status=humidity < 60,
    )
    data = update_container_data(db, container_id, update)

    return data


@app.put("/containers/{container_id}/data", response_model=ContainerDataResponse)
async def update_container_data_endpoint(
    container_id: int,
    data_update: ContainerDataUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    db_container = get_container_by_id(db, container_id)
    if not db_container:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Container not found")

    if current_user.role == "ADMIN":
        if db_container.created_by != current_user.id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
    else:
        if not any(worker.id == current_user.id for worker in db_container.workers):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")

    return update_container_data(db, container_id, data_update)


@app.get("/containers/{container_id}/data/history")
async def get_container_data_history(
    container_id: int,
    hours: int = 24,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get historical sensor data for a container (simulated time series)."""
    from datetime import timedelta
    import random

    db_container = get_container_by_id(db, container_id)
    if not db_container:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Container not found")

    if current_user.role == "ADMIN":
        if db_container.created_by != current_user.id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")
    else:
        if not any(worker.id == current_user.id for worker in db_container.workers):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied")

    # Generate realistic historical data
    from datetime import datetime
    history = []
    now = datetime.utcnow()

    for i in range(hours, 0, -1):
        timestamp = now - timedelta(hours=i)

        base_temp = 24
        temp_variation = random.gauss(0, 2)
        temperature = round(base_temp + temp_variation, 1)

        base_humidity = 65
        hum_variation = random.gauss(0, 5)
        humidity = max(20, min(100, round(base_humidity + hum_variation, 1)))

        hour = timestamp.hour
        if 6 <= hour <= 18:
            light_level = round(600 + random.uniform(-100, 300), 1)
        else:
            light_level = round(random.uniform(0, 50), 1)

        history.append({
            "timestamp": timestamp.isoformat() + "Z",
            "temperature": temperature,
            "humidity": humidity,
            "light_level": light_level,
        })

    return {"history": history}


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "Locust Farm Management API"}


@app.get("/")
async def root():
    return {"message": "Locust Farming API is running"}
