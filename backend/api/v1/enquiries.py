"""
Enquiry create (public) and list (authenticated admin) endpoints.
"""

from __future__ import annotations

import logging
import time
import uuid
from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field, field_validator

from .auth import get_supabase_client, require_supabase_user

logger = logging.getLogger(__name__)

router = APIRouter(tags=["enquiries"])


class EnquiryCreate(BaseModel):
    full_name: str = Field(min_length=1, max_length=200)
    mobile: str = Field(min_length=1, max_length=40)
    email: str = Field(min_length=3, max_length=254)
    organisation: str = Field(min_length=1, max_length=200)
    designation: str | None = Field(default=None, max_length=200)
    city: str = Field(min_length=1, max_length=120)
    state: str = Field(min_length=1, max_length=120)
    category: str = Field(min_length=1, max_length=200)
    offering: str = Field(default="", max_length=300)
    requirements: str = Field(min_length=1, max_length=5000)
    consent: bool
    source_path: str = Field(default="/", max_length=500)

    @field_validator("email")
    @classmethod
    def email_must_look_valid(cls, value: str) -> str:
        cleaned = value.strip()
        if "@" not in cleaned or "." not in cleaned.split("@")[-1]:
            raise ValueError("Invalid email address")
        return cleaned


class EnquiryOut(BaseModel):
    id: str
    public_id: str
    created_at: str
    full_name: str
    mobile: str
    email: str
    organisation: str
    designation: str | None = None
    city: str
    state: str
    category: str
    offering: str
    requirements: str
    consent: bool
    source_path: str


def _new_public_id() -> str:
    return f"ENQ-{int(time.time() * 1000)}-{uuid.uuid4().hex[:6].upper()}"


def _row_to_enquiry(row: dict[str, Any]) -> EnquiryOut:
    return EnquiryOut(
        id=str(row["id"]),
        public_id=str(row["public_id"]),
        created_at=str(row["created_at"]),
        full_name=str(row["full_name"]),
        mobile=str(row["mobile"]),
        email=str(row["email"]),
        organisation=str(row["organisation"]),
        designation=row.get("designation"),
        city=str(row["city"]),
        state=str(row["state"]),
        category=str(row["category"]),
        offering=str(row.get("offering") or ""),
        requirements=str(row["requirements"]),
        consent=bool(row["consent"]),
        source_path=str(row["source_path"]),
    )


@router.post(
    "/enquiries",
    response_model=EnquiryOut,
    status_code=status.HTTP_201_CREATED,
)
def create_enquiry(payload: EnquiryCreate) -> EnquiryOut:
    """Public endpoint: persist a website enquiry."""
    if not payload.consent:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Consent is required to submit an enquiry",
        )

    public_id = _new_public_id()
    record = {
        "public_id": public_id,
        "full_name": payload.full_name.strip(),
        "mobile": payload.mobile.strip(),
        "email": str(payload.email).strip().lower(),
        "organisation": payload.organisation.strip(),
        "designation": (payload.designation or "").strip() or None,
        "city": payload.city.strip(),
        "state": payload.state.strip(),
        "category": payload.category.strip(),
        "offering": payload.offering.strip(),
        "requirements": payload.requirements.strip(),
        "consent": True,
        "source_path": payload.source_path.strip() or "/",
    }

    supabase = get_supabase_client()
    try:
        response = supabase.table("enquiries").insert(record).execute()
    except Exception as exc:
        logger.exception("Failed to insert enquiry")
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Could not save enquiry",
        ) from exc

    rows = getattr(response, "data", None) or []
    if not rows:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Enquiry was not saved",
        )

    return _row_to_enquiry(rows[0])


@router.get(
    "/enquiries",
    response_model=list[EnquiryOut],
    dependencies=[Depends(require_supabase_user)],
)
def list_enquiries() -> list[EnquiryOut]:
    """Authenticated admin endpoint: list enquiries newest first."""
    supabase = get_supabase_client()
    try:
        response = supabase.table("enquiries").select("*").order("created_at", desc=True).execute()
    except Exception as exc:
        logger.exception("Failed to list enquiries")
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Could not load enquiries",
        ) from exc

    rows = getattr(response, "data", None) or []
    return [_row_to_enquiry(row) for row in rows]
