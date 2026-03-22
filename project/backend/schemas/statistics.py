from pydantic import BaseModel


class Page(BaseModel):
    name: str = ""
    address: str = ""


class Kpi(BaseModel):
    page_id: int = 0
    counter: int = 0
    time: float = 0.0


class Statistics(BaseModel):
    page_id: int = 0
    page_name: str = ""
    kpi_counter: int = 0
    kpi_time: float = 0.0
