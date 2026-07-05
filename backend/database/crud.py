"""Reusable CRUD helpers for MongoDB collections.

All helpers no-op safely when Mongo isn't configured, returning None / [] so
route handlers stay linear.
"""
from __future__ import annotations

from datetime import datetime
from typing import Any, Dict, List, Optional

from database.mongodb import get_collection


def _now() -> datetime:
    return datetime.utcnow()


def insert_one(collection: str, doc: Dict[str, Any]) -> Optional[str]:
    col = get_collection(collection)
    if col is None:
        return None
    doc = {**doc, "created_at": _now()}
    result = col.insert_one(doc)
    return str(result.inserted_id)


def find_many(collection: str, query: Optional[Dict[str, Any]] = None, limit: int = 50) -> List[Dict[str, Any]]:
    col = get_collection(collection)
    if col is None:
        return []
    cursor = col.find(query or {}).sort("created_at", -1).limit(limit)
    return [_stringify_id(d) for d in cursor]


def find_one(collection: str, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    col = get_collection(collection)
    if col is None:
        return None
    doc = col.find_one(query)
    return _stringify_id(doc) if doc else None


def update_one(collection: str, query: Dict[str, Any], update: Dict[str, Any]) -> int:
    col = get_collection(collection)
    if col is None:
        return 0
    result = col.update_one(query, {"$set": {**update, "updated_at": _now()}})
    return result.modified_count


def delete_one(collection: str, query: Dict[str, Any]) -> int:
    col = get_collection(collection)
    if col is None:
        return 0
    return col.delete_one(query).deleted_count


def _stringify_id(doc: Optional[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    if not doc:
        return doc
    if "_id" in doc:
        doc["_id"] = str(doc["_id"])
    return doc