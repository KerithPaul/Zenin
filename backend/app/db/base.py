from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass


from models.user import User
from models.player import Player

from models.blacklisted_token import BlacklistedToken

from models.audit_log import AuditLog

from models.quest import Quest
from models.player_quest import PlayerQuest

from models.dungeon import Dungeon
from models.player_dungeon_run import PlayerDungeonRun

from models.workout_log import WorkoutLog

from models.achievement import Achievement
from models.player_achievement import PlayerAchievement