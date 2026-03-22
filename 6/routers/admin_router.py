from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession

from database.database import get_async_session
from models.models import Page as PageModel, KPI, User
from schemas.statistics import Page as PageSchema, Statistics
from auth.auth import current_active_user

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

@router.post("/create_page")
async def create_page(page: PageSchema, session: AsyncSession = Depends(get_async_session), 
                      user: User = Depends(current_active_user)):
    new_page = PageModel(name=page.name, address=page.address)
    await session.add(new_page)
    await session.flush()
    
    new_kpi = KPI(page_id=new_page.id, counter=0, time=0.0)
    await session.add(new_kpi)
    
    await session.commit()
    
    return {"message": f"Page created: {new_page.name} {new_page.address}", "page_id": new_page.id}

@router.delete("/remove_page")
async def remove_page(page_id: int, session: AsyncSession = Depends(get_async_session), 
                      user: User = Depends(current_active_user)):
    try:
        page = await session.get(PageModel, page_id)
        
        if not page:
            raise HTTPException(status_code=404, detail=f"Страница с ID {page_id} не найдена")
        
        page_name = page.name

        query_delete_kpi = delete(KPI).where(KPI.page_id == page_id)
        await session.execute(query_delete_kpi)
        
        await session.delete(page)
        await session.commit()
        
        return {
            "message": f"Страница '{page_name}' (ID: {page_id}) успешно удалена",
            "deleted_page_id": page_id
        }
        
    except Exception as e:
        await session.rollback()
        raise HTTPException(status_code=500, detail=f"Ошибка при удалении: {str(e)}")

@router.get("/pages/{page_id}")
async def get_page(page_id: int, session: AsyncSession = Depends(get_async_session), 
                   user: User = Depends(current_active_user)) -> PageSchema:
    query = (update(KPI).where(KPI.page_id == page_id).values(counter=(KPI.counter + 1)))
    await session.execute(query)
    await session.commit()
    
    page = await session.get(PageModel, page_id)
    
    if not page:
        return None
    
    return PageSchema(name=page.name, address=page.address)

@router.get("/pages")
async def get_page_id_by_name(page_name: str, session: AsyncSession = Depends(get_async_session), 
                              user: User = Depends(current_active_user)):
    query = select(PageModel).where(PageModel.name == page_name)
    result = await session.execute(query)
    page = result.scalar_one_or_none()
    
    if not page:
        return None
    
    return page.id

@router.post("/pages/{page_id}/time")
async def update_page(page_id: int, elapsed_time: float, session: AsyncSession = Depends(get_async_session), 
                      user: User = Depends(current_active_user)):
    query = (update(KPI).where(KPI.page_id == page_id).values(time=(KPI.time + elapsed_time)))
    await session.execute(query)
    await session.commit()

    return f"Added {elapsed_time} seconds to page {page_id}"

@router.get("/kpis")
async def get_kpis(session: AsyncSession = Depends(get_async_session), 
                   user: User = Depends(current_active_user)):
    query = select(KPI)
    kpis = await session.execute(query).scalars().all()
    
    result = []
    for kpi in kpis:
        result.append({
            "page_id": kpi.page_id,
            "counter": kpi.counter,
            "time": kpi.time
        })
    
    return result

@router.get("/statistics")
async def get_statistics(session: AsyncSession = Depends(get_async_session), 
                         user: User = Depends(current_active_user)):
    query = (
        select(PageModel, KPI)
        .join(KPI, PageModel.id == KPI.page_id)
        .order_by(PageModel.id)
    )
    result = await session.execute(query)
    rows = result.all()
    
    statistics = []
    for page, kpi in rows:
        stats = Statistics(
            page_id=page.id,
            page_name=page.name,
            kpi_counter=kpi.counter,
            kpi_time=kpi.time
        )
        statistics.append(stats)
    
    return statistics

@router.get("/clear")
async def clear_page(session: AsyncSession = Depends(get_async_session), 
                     user: User = Depends(current_active_user)):
    query = select(KPI)
    result = await session.execute(query)
    kpis = result.scalars().all()
    
    for kpi in kpis:
        kpi.counter = 0
        kpi.time = 0.0
    
    await session.commit()
    
    return {"message": "All statistics cleared"}
