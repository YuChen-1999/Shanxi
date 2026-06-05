from sqlalchemy import Column, String, Float, Text
from app.database import Base


class POI(Base):
    __tablename__ = "pois"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)  # hist / food / folk
    lat = Column(Float, nullable=False)
    lng = Column(Float, nullable=False)
    summary = Column(String, nullable=False)
    dynasty = Column(String, default="")
    content = Column(Text, default="")
    city = Column(String, default="taiyuan")
