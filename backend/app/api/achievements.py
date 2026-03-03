from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from db.session import get_db
from api.dependencies import get_current_player
from models.achievement import Achievement
from models.player_achievement import PlayerAchievement


router = APIRouter(
    prefix="/api/achievements", 
    tags=["Achievements"],
    dependencies=[Depends(get_current_player)]
)

@router.get("/my")
def get_achievements(
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    
    achievements = db.query(Achievement).all()

    earned = db.query(PlayerAchievement)\
        .filter(PlayerAchievement.player_id == player.id)\
        .all()
    
    earned_ids = {a.achievement_id for a in earned}
    
    return [
        {
            "id": a.id,
            "name": a.name,
            "description": a.description,
            "emoji": a.emoji,
            "earned": a.id in earned_ids
        }
        for a in achievements
    ]