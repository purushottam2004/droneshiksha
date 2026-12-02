"""
Unit tests for enquiry create/list handlers.
"""

from types import SimpleNamespace
from unittest.mock import MagicMock, patch

import pytest
from fastapi import HTTPException

from api.v1.enquiries import EnquiryCreate, create_enquiry, list_enquiries


def _payload(**overrides: object) -> EnquiryCreate:
    base = {
        "full_name": "Ada Lovelace",
        "mobile": "9999999999",
        "email": "ada@example.com",
        "organisation": "Analytical Engines",
        "designation": "Mathematician",
        "city": "Pune",
        "state": "Maharashtra",
        "category": "Drone Training & Education",
        "offering": "DGCA RPC",
        "requirements": "Need a cohort quote",
        "consent": True,
        "source_path": "/contact",
    }
    base.update(overrides)
    return EnquiryCreate(**base)  # type: ignore[arg-type]


class TestCreateEnquiry:
    def test_rejects_missing_consent(self):
        with pytest.raises(HTTPException) as exc:
            create_enquiry(_payload(consent=False))
        assert exc.value.status_code == 400

    def test_inserts_and_returns_enquiry(self):
        fake_client = MagicMock()
        fake_client.table.return_value.insert.return_value.execute.return_value = SimpleNamespace(
            data=[
                {
                    "id": "11111111-1111-1111-1111-111111111111",
                    "public_id": "ENQ-1",
                    "created_at": "2026-03-24T10:00:00+00:00",
                    "full_name": "Ada Lovelace",
                    "mobile": "9999999999",
                    "email": "ada@example.com",
                    "organisation": "Analytical Engines",
                    "designation": "Mathematician",
                    "city": "Pune",
                    "state": "Maharashtra",
                    "category": "Drone Training & Education",
                    "offering": "DGCA RPC",
                    "requirements": "Need a cohort quote",
                    "consent": True,
                    "source_path": "/contact",
                }
            ]
        )

        with patch("api.v1.enquiries.get_supabase_client", return_value=fake_client):
            result = create_enquiry(_payload())

        assert result.public_id == "ENQ-1"
        assert result.email == "ada@example.com"
        fake_client.table.assert_called_once_with("enquiries")

    def test_raises_502_when_insert_returns_empty(self):
        fake_client = MagicMock()
        fake_client.table.return_value.insert.return_value.execute.return_value = SimpleNamespace(
            data=[]
        )

        with patch("api.v1.enquiries.get_supabase_client", return_value=fake_client):
            with pytest.raises(HTTPException) as exc:
                create_enquiry(_payload())
        assert exc.value.status_code == 502


class TestListEnquiries:
    def test_maps_rows(self):
        fake_client = MagicMock()
        ordered = fake_client.table.return_value.select.return_value.order
        ordered.return_value.execute.return_value = SimpleNamespace(
            data=[
                {
                    "id": "22222222-2222-2222-2222-222222222222",
                    "public_id": "ENQ-2",
                    "created_at": "2026-03-24T11:00:00+00:00",
                    "full_name": "Grace Hopper",
                    "mobile": "8888888888",
                    "email": "grace@example.com",
                    "organisation": "USN",
                    "designation": None,
                    "city": "Mumbai",
                    "state": "Maharashtra",
                    "category": "Other",
                    "offering": "",
                    "requirements": "Demo request",
                    "consent": True,
                    "source_path": "/quote",
                }
            ]
        )

        with patch("api.v1.enquiries.get_supabase_client", return_value=fake_client):
            rows = list_enquiries()

        assert len(rows) == 1
        assert rows[0].public_id == "ENQ-2"
        assert rows[0].designation is None
