from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import Optional, List

from app.database import SessionLocal
from app.models import POI

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/")
def list_pois(
    category: Optional[str] = Query(None, description="按分类筛选，多个用逗号分隔：hist,food,folk"),
    db: Session = Depends(get_db),
):
    """返回所有 POI，支持按 category 筛选。"""
    query = db.query(POI)
    if category:
        # 支持逗号拼接的多值筛选，如 ?category=hist,food
        categories = [c.strip() for c in category.split(",") if c.strip()]
        if len(categories) == 1:
            query = query.filter(POI.category == categories[0])
        else:
            query = query.filter(POI.category.in_(categories))
    pois = query.all()
    return [
        {
            "id": p.id,
            "name": p.name,
            "category": p.category,
            "lat": p.lat,
            "lng": p.lng,
            "summary": p.summary,
            "dynasty": p.dynasty,
            "content": p.content,
            "city": p.city,
        }
        for p in pois
    ]


@router.get("/{poi_id}")
def get_poi(poi_id: str, db: Session = Depends(get_db)):
    """返回单个 POI 详情。"""
    poi = db.query(POI).filter(POI.id == poi_id).first()
    if not poi:
        raise HTTPException(status_code=404, detail="POI not found")
    return {
        "id": poi.id,
        "name": poi.name,
        "category": poi.category,
        "lat": poi.lat,
        "lng": poi.lng,
        "summary": poi.summary,
        "dynasty": poi.dynasty,
        "content": poi.content,
        "city": poi.city,
    }
