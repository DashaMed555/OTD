from fastapi import APIRouter, Depends
from sqlalchemy import select, insert, update
from sqlalchemy.orm import Session

from database import get_sync_session
from models.models import kpi, pages
from schemas.schemas import Page, Statistics

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

@router.post("/create_page")
def create_page(page: Page, session: Session = Depends(get_sync_session)):
    query = insert(pages).values(name=page.name, address=page.address)
    result = session.execute(query)

    page_id = result.inserted_primary_key[0]

    kpi_query = insert(kpi).values(page_id=page_id, counter=0, time=0.0)
    session.execute(kpi_query)

    session.commit()

    return "Page created: " + page.name + " " + page.address

@router.get("/pages/{page_id}")
def get_page(page_id: int, session: Session = Depends(get_sync_session)) -> Page:
    query = (update(kpi).where(kpi.c.page_id == page_id).values(counter=(kpi.c.counter + 1)))
    session.execute(query)
    session.commit()

    result = session.execute(select(pages).where(pages.c.id == page_id))
    page = next(iter(result.all()), None)

    p = Page(name="", address="")

    if page is not None:
        p.name = page.name
        p.address = page.address
    
    return p

@router.get("/pages")
def get_page_id_by_name(page_name: str, session: Session = Depends(get_sync_session)):
    query = select(pages).where(pages.c.name == page_name)
    result = session.execute(query)
    page = next(iter(result.all()), None)

    if page is None:
        return None

    return page.id

@router.post("/pages/{page_id}/time")
def update_page(page_id: int, elapsed_time: float, session: Session = Depends(get_sync_session)):
    query = (update(kpi).where(kpi.c.page_id == page_id).values(time=(kpi.c.time + elapsed_time)))
    session.execute(query)
    session.commit()

    return "Page updated: " + str(elapsed_time) + " seconds have been added to the time spent on the page " + str(page_id)

@router.get("/kpis")
def get_kpis(session: Session = Depends(get_sync_session)):
    query = select(kpi)
    result = session.execute(query)
    all = result.all()
    res = ""

    for rec in all:
        res += "Page: " + str(rec.page_id) + " KPI: " + str(rec.counter) + " " + str(rec.time) + " | "
    
    return res

@router.get("/statistics")
def get_statistics(session: Session = Depends(get_sync_session)):
    query = select(pages, kpi).join(kpi, pages.c.id == kpi.c.page_id)
    result = session.execute(query)
    all_info = result.all()

    all_info_sorted = sorted(all_info, key=lambda x: x.page_id)

    statistics = [Statistics(page_id=all_info_record.page_id,
                             page_name=all_info_record.name,
                             kpi_counter=all_info_record.counter,
                             kpi_time=all_info_record.time) for all_info_record in all_info_sorted]
    
    return statistics

@router.get("/clear")
def clear_page(session: Session = Depends(get_sync_session)):
    query = (update(kpi).values(counter=0, time=0.0))
    session.execute(query)
    session.commit()

    return "Page statistics cleared"
