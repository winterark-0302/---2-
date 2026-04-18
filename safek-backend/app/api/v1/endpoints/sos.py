from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class EmergencyContact(BaseModel):
    name: str
    number: str
    is_multilingual: bool

class PhraseCard(BaseModel):
    category: str
    title_en: str
    korean_text: str
    pronunciation: str
    action_link: str | None = None

class SOSGuidesResponse(BaseModel):
    emergency_contacts: list[EmergencyContact]
    phrase_cards: list[PhraseCard]

@router.get("", response_model=SOSGuidesResponse)
async def get_sos_guides(lang: str = "en"):
    return {
        "emergency_contacts": [
            {"name": "1330 Travel Helpline", "number": "1330", "is_multilingual": True},
            {"name": "Police", "number": "112", "is_multilingual": True},
            {"name": "Fire & Ambulance", "number": "119", "is_multilingual": True}
        ],
        "phrase_cards": [
            {
                "category": "TAXI_ISSUE",
                "title_en": "The meter is not on.",
                "korean_text": "미터기를 켜주세요.",
                "pronunciation": "Mi-teo-gi-reul kyeo-ju-se-yo",
                "action_link": "https://seoul.go.kr/foreigner_taxi_report" 
            },
            {
                "category": "MEDICAL",
                "title_en": "It hurts here.",
                "korean_text": "여기가 아파요.",
                "pronunciation": "Yeo-gi-ga a-pa-yo"
            }
        ]
    }
