from enum import Enum


class QuestDifficulty(str, Enum):

    easy = "easy"
    medium = "medium"
    hard = "hard"


class QuestType(str, Enum):

    daily = "daily"
    weekly = "weekly"


class QuestStatus(str, Enum):

    available = "available"
    in_progress = "in_progress"
    completed = "completed"


class DungeonDifficulty(str, Enum):

    easy = "easy"
    medium = "medium"
    hard = "hard"
    boss = "boss"


class DungeonStatus(str, Enum):

    entered = "entered"
    completed = "completed"
    failed = "failed"