from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "sqlite:///./shanxi.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def init_db():
    """创建所有表并插入初始数据。"""
    from app.models import POI  # noqa: F811

    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # 检查是否已有数据，避免重复插入
        existing = db.query(POI).first()
        if existing:
            return

        pois = [
            POI(
                id="jinci",
                name="晋祠",
                category="hist",
                lat=36.8724,
                lng=111.8855,
                summary="中国现存最早的古典祠堂园林，宋代彩塑与难老泉闻名天下。",
                dynasty="北魏",
                city="taiyuan",
                content=(
                    """晋祠，坐落于太原西南悬瓮山麓，是中国现存最早的古典祠堂园林，"""
                    """被誉为"中国古建筑博物馆"。祠内圣母殿建于北宋天圣年间，殿内四十三尊宋代彩塑"""
                    """栩栩如生，尤以三十三尊侍女像最为精妙，眉眼间流转着千年之前的喜怒哀乐。"""
                    """难老泉自悬瓮山岩层涌出，终年不竭，泉水清冽如碧，李白曾赞叹"晋祠流水如碧玉"。"""
                    """周柏唐槐苍劲如龙，见证了一千四百余年的风雨。"""
                    """这里的一砖一瓦、一草一木，都浸透了山西人的精神底色。"""
                ),
            ),
            POI(
                id="shuangta",
                name="双塔寺",
                category="hist",
                lat=37.8380,
                lng=112.5750,
                summary="太原的城市标志，明代双塔凌霄而立，登临可俯瞰整座龙城。",
                dynasty="明",
                city="taiyuan",
                content=(
                    """双塔寺，本名永祚寺，坐落于太原城东南郝庄。寺内两座砖塔拔地而起，"""
                    """一曰文峰塔，一曰宣文塔，均为明代万历年间所建，高逾五十四米，"""
                    """是太原现存最高的古建筑。双塔一东一西，相望而立，如两柄出鞘之剑直刺云霄，"""
                    """四百年来守望这座城市的日升月落。塔身以青砖砌就，十三层八角，"""
                    """檐角悬挂铜铃，山风吹过，铃声清越悠远。登上塔顶，"""
                    """整座太原城尽收眼底，汾河如带，远山如黛。太原人常说："""
                    """"看见双塔，就看见了家。"这里早已成为这座城市的精神坐标。"""
                ),
            ),
            POI(
                id="tianlong",
                name="天龙山石窟",
                category="hist",
                lat=37.6780,
                lng=112.4150,
                summary="东魏至唐代的佛教艺术瑰宝，石窟依山而凿，松涛与佛影相伴。",
                dynasty="北魏",
                city="taiyuan",
                content=(
                    """天龙山石窟位于太原西南天龙山腰，始凿于东魏，历经北齐、隋、唐四代，"""
                    """距今已有一千四百余年。石窟分东西两峰，现存洞窟二十五座，"""
                    """造像五百余尊。其中最负盛名的是第九窟的唐代弥勒大佛，"""
                    """高近八米，面容丰腴，衣纹流畅如行云流水，展现了盛唐时期登峰造极的雕刻技艺。"""
                    """天龙山之名，取自《易经》"天龙"之意，山中松柏苍翠，溪涧潺潺，"""
                    """每到雨后初晴，云雾缭绕山腰，佛像若隐若现，仿若天界梵音。"""
                    """这里的每一尊造像，都是匠人将信仰与生命凿进石头的不朽诗篇。"""
                ),
            ),
        ]

        db.add_all(pois)
        db.commit()
    finally:
        db.close()
