from sqlalchemy import MetaData, Table, Column, Integer, String, Float, ForeignKey

metadata = MetaData()

pages = Table(
    "pages",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String, default=""),
    Column("address", String, default="")
)

kpi = Table(
    "kpi",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("page_id", Integer, ForeignKey("pages.id")),
    Column("counter", Integer, default=0),
    Column("time", Float, default=0.0)
)
