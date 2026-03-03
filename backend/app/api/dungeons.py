from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime

from db.session import get_db
from api.dependencies import get_current_player
from models.dungeon import Dungeon
from models.player_dungeon_run import PlayerDungeonRun
from models.enums import DungeonStatus


router = APIRouter(
    prefix="/api/dungeons", 
    tags=["Dungeons"],
    dependencies=[Depends(get_current_player)]
    )


@router.get("/active")
def get_dungeons(db: Session = Depends(get_db)):
    return db.query(Dungeon).all()



@router.post("/{dungeon_id}/enter")
def enter_dungeon(
    dungeon_id: int,
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    
    dungeon = db.query(Dungeon).filter(Dungeon.id == dungeon_id).first()

    if not dungeon:
        raise HTTPException(status_code=404, detail="Dungeon not found")
    
    if player.health <= 0:
        raise HTTPException(status_code=400, detail="Not enough health")
    

    run = PlayerDungeonRun(
        player_id = player.id,
        dungeon_id=dungeon_id
    )

    player.health -= 10
    dungeon.participation_count += 1

    db.add(run)
    db.commit()

    return {"message": "Dungeon entered", "remaining_health": player.health}





@router.post("/{dungeon_id}/complete")
def complete_dungeon(
    dungeon_id: int,
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    
    run = db.query(PlayerDungeonRun).filter(
        PlayerDungeonRun.player_id == player.id,
        PlayerDungeonRun.dungeon_id == dungeon_id,
        PlayerDungeonRun.status == DungeonStatus.entered
    ).first()

    if not run:
        raise HTTPException(status_code=404, detail="Dungeon run not found")
    
    dungeon = db.query(Dungeon).filter(Dungeon.id == dungeon_id).first()

    run.status = DungeonStatus.completed
    run.completed_at = datetime.utcnow()

    player.gold += dungeon.reward_gold
    player.xp += 50

    db.commit()

    return {"message": "Dungeon completed", "reward_gold": dungeon.reward_gold, "reward_xp": 50}