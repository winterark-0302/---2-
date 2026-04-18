import math

def get_kma_grid(lat: float, lon: float) -> tuple[int, int]:
    """
    WGS84 위경도 좌표를 기상청 단기예보 API용 격자 좌표(NX, NY)로 변환합니다.
    """
    RE = 6371.00877 # 지구 반경(km)
    GRID = 5.0      # 격자 간격(km)
    SLAT1 = 30.0 * math.pi / 180.0 # 투영 위도1
    SLAT2 = 60.0 * math.pi / 180.0 # 투영 위도2
    OLON = 126.0 * math.pi / 180.0 # 기준점 경도
    OLAT = 38.0 * math.pi / 180.0  # 기준점 위도
    XO = 43 # 기준점 X좌표
    YO = 136 # 기준점 Y좌표

    sn = math.log(math.cos(SLAT1) / math.cos(SLAT2)) / math.log(math.tan(math.pi / 4.0 + SLAT2 / 2.0) / math.tan(math.pi / 4.0 + SLAT1 / 2.0))
    sf = math.tan(math.pi / 4.0 + SLAT1 / 2.0)
    sf = math.pow(sf, sn) * math.cos(SLAT1) / sn
    ro = math.tan(math.pi / 4.0 + OLAT / 2.0)
    ro = RE / GRID * sf / math.pow(ro, sn)

    ra = math.tan(math.pi / 4.0 + lat * math.pi / 180.0 / 2.0)
    ra = RE / GRID * sf / math.pow(ra, sn)
    theta = lon * math.pi / 180.0 - OLON
    if theta > math.pi:
        theta -= 2.0 * math.pi
    if theta < -math.pi:
        theta += 2.0 * math.pi
    theta *= sn

    nx = math.floor(ra * math.sin(theta) + XO + 0.5)
    ny = math.floor(ro - ra * math.cos(theta) + YO + 0.5)

    return int(nx), int(ny)

# 사용 예시 (서울시청 위경도)
# nx, ny = get_kma_grid(37.5665, 126.9780) -> 결과: (60, 127)
