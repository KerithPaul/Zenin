from pydantic import BaseModel


class PlayerProfile(BaseModel):
    username: str
    level: int
    xp: int
    gold: int
    health: int
    max_health: int


class PlayerStatsResponse(BaseModel):
    total_workouts: int
    total_calories: int
    personal_records: int
    weekly_workouts: int