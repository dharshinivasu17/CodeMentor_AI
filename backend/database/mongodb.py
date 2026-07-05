"""MongoDB Atlas client and collection accessors.

If MONGO_URI is missing, everything degrades to no-op so the API still works.
"""
from __future__ import annotations

import logging
import os
from typing import Optional

logger = logging.getLogger("mongodb")

_MONGO_URI = os.getenv("MONGO_URI")
_DB_NAME = os.getenv("MONGO_DB", "codepilot")

_client = None
_db = None

if _MONGO_URI:
    try:
        from pymongo import MongoClient  # type: ignore

        _client = MongoClient(_MONGO_URI, serverSelectionTimeoutMS=5000)
        _db = _client[_DB_NAME]
        logger.info("MongoDB connected to db=%s", _DB_NAME)
    except Exception as e:  # pragma: no cover
        logger.warning("MongoDB init failed: %s", e)
        _client = None
        _db = None
else:
    logger.warning("MONGO_URI not set — persistence disabled.")


COLLECTION_NAMES = ["users", "reviews", "history", "roadmaps", "bookmarks"]


def get_db():
    return _db


def get_collection(name: str):
    if _db is None:
        return None
    if name not in COLLECTION_NAMES:
        raise ValueError(f"Unknown collection: {name}")
    return _db[name]


def is_connected() -> bool:
    return _db is not None