from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta

from db.session import get_db
from api.dependencies import get_current_player
from models.workout_log import WorkoutLog
from schemas.player import PlayerStatsResponse, PlayerProfile

router = APIRouter(
    prefix="/api/players", 
    tags=['Players'],
    dependencies=[Depends(get_current_player)]
    )


@router.get("/me", response_model=PlayerProfile)
def get_me(player = Depends(get_current_player)):
    return player


@router.get("/me/stats", response_model=PlayerStatsResponse)
def get_stats(
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    
    total_workouts = db.query(func.count(WorkoutLog.id))\
        .filter(WorkoutLog.player_id == player.id).scalar()
    
    total_calories = db.query(func.sum(WorkoutLog.calories_burned))\
        .filter(WorkoutLog.player_id == player.id).scalar() or 0
    
    personal_records = db.query(func.count(WorkoutLog.id))\
        .filter(
            WorkoutLog.player_id == player.id, 
            WorkoutLog.is_personal_record == True
            ).scalar()
    
    week_ago = datetime.utcnow() - timedelta(days=7)

    weekly_workouts = db.query(func.count(WorkoutLog.id))\
        .filter(
            WorkoutLog.player_id == player.id, 
            WorkoutLog.date >= week_ago
            ).scalar()
    
    return {
        "total_workouts": total_workouts,
        "total_calories": total_calories,
        "personal_records": personal_records,
        "weekly_workouts": weekly_workouts
    }