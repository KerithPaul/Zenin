from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import and_

from db.session import get_db
from api.dependencies import get_current_player
from models.quest import Quest
from models.player_quest import PlayerQuest
from models.enums import QuestStatus


router = APIRouter(
    prefix="/api/quests", 
    tags=["Quests"],
    dependencies=[Depends(get_current_player)]
    )

@router.get("/active")
def get_quests(
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    
    quests = db.query(Quest).all()

    player_quests = db.query(PlayerQuest)\
        .filter(PlayerQuest.player_id == player.id)\
        .all()
    
    player_quest_map = {pq.quest_id: pq for pq in player_quests}

    response = []


    for quest in quests:
        pq = player_quest_map.get(quest.id)

        response.append({
            "id": quest.id,
            "title": quest.title,
            "description": quest.description,
            "difficulty": quest.difficulty,
            "reward_xp": quest.reward_xp,
            "reward_gold": quest.reward_gold,
            "max_progress": quest.max_progress,
            "status": pq.status if pq else "available",
            "progress": pq.progress if pq else 0
        })

    return response




@router.post("/{quest_id}/accept")
def accept_quest(
    quest_id: int,
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    
    existing = db.query(PlayerQuest).filter(
        and_(
            PlayerQuest.player_id == player.id,
            PlayerQuest.quest_id == quest_id
        )
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Quest already accepted")
    
    new_pq = PlayerQuest(
        player_id = player.id,
        quest_id = quest_id,
        status = QuestStatus.in_progress
    )

    db.add(new_pq)
    db.commit()

    return {"message": "Quest accepted"}




@router.post("/{quest_id}/progress")
def update_progress(
    quest_id: int,
    amount: int = 1,
    player = Depends(get_current_player),
    db: Session = Depends(get_db)
):
    pq = db.query(PlayerQuest).filter(
        and_(
            PlayerQuest.player_id == player.id,
            PlayerQuest.quest_id == quest_id,
            PlayerQuest.status == QuestStatus.in_progress
        )
    ).first()

    if not pq:
        raise HTTPException(status_code=404, detail="Quest not active")
    
    quest = db.query(Quest).filter(Quest.id == quest_id).first()

    pq_progress += amount

    if pq_progress >= quest.max_progress:
        pq.status = QuestStatus.completed
        player.xp += quest.reward_xp
        player.gold += quest.reward_gold

    db.commit()

    return {"message": "Progress updated"}