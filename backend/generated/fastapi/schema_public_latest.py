import datetime

from pydantic import UUID4, BaseModel, Field

# CUSTOM CLASSES
# Note: These are custom model classes for defining common features among
# Pydantic Base Schema.


class CustomModel(BaseModel):
    """Base model class with common features."""

    pass


class CustomModelInsert(CustomModel):
    """Base model for insert operations with common features."""

    pass


class CustomModelUpdate(CustomModel):
    """Base model for update operations with common features."""

    pass


# BASE CLASSES
# Note: These are the base Row models that include all fields.


class EnquiriesBaseSchema(CustomModel):
    """Enquiries Base Schema."""

    # Primary Keys
    id: UUID4

    # Columns
    category: str
    city: str
    consent: bool
    created_at: datetime.datetime
    designation: str | None = Field(default=None)
    email: str
    full_name: str
    mobile: str
    offering: str
    organisation: str
    public_id: str
    requirements: str
    source_path: str
    state: str


class UsersBaseSchema(CustomModel):
    """Users Base Schema."""

    # Primary Keys
    id: UUID4

    # Columns
    created_at: datetime.datetime
    display_name: str | None = Field(default=None)
    updated_at: datetime.datetime
    username: str | None = Field(default=None)


# INSERT CLASSES
# Note: These models are used for insert operations. Auto-generated fields
# (like IDs and timestamps) are optional.


class EnquiriesInsert(CustomModelInsert):
    """Enquiries Insert Schema."""

    # Primary Keys
    id: UUID4 | None = Field(default=None)

    # Required fields
    category: str
    city: str
    consent: bool
    email: str
    full_name: str
    mobile: str
    organisation: str
    public_id: str
    requirements: str
    source_path: str
    state: str

    # Optional fields
    created_at: datetime.datetime | None = Field(default=None)
    designation: str | None = Field(default=None)
    offering: str | None = Field(default=None)


class UsersInsert(CustomModelInsert):
    """Users Insert Schema."""

    # Primary Keys
    id: UUID4

    # Field properties:
    # created_at: has default value
    # display_name: nullable
    # updated_at: has default value
    # username: nullable

    # Optional fields
    created_at: datetime.datetime | None = Field(default=None)
    display_name: str | None = Field(default=None)
    updated_at: datetime.datetime | None = Field(default=None)
    username: str | None = Field(default=None)


# UPDATE CLASSES
# Note: These models are used for update operations. All fields are optional.


class EnquiriesUpdate(CustomModelUpdate):
    """Enquiries Update Schema."""

    # Primary Keys
    id: UUID4 | None = Field(default=None)

    # Optional fields
    category: str | None = Field(default=None)
    city: str | None = Field(default=None)
    consent: bool | None = Field(default=None)
    created_at: datetime.datetime | None = Field(default=None)
    designation: str | None = Field(default=None)
    email: str | None = Field(default=None)
    full_name: str | None = Field(default=None)
    mobile: str | None = Field(default=None)
    offering: str | None = Field(default=None)
    organisation: str | None = Field(default=None)
    public_id: str | None = Field(default=None)
    requirements: str | None = Field(default=None)
    source_path: str | None = Field(default=None)
    state: str | None = Field(default=None)


class UsersUpdate(CustomModelUpdate):
    """Users Update Schema."""

    # Primary Keys
    id: UUID4 | None = Field(default=None)

    # Field properties:
    # created_at: has default value
    # display_name: nullable
    # updated_at: has default value
    # username: nullable

    # Optional fields
    created_at: datetime.datetime | None = Field(default=None)
    display_name: str | None = Field(default=None)
    updated_at: datetime.datetime | None = Field(default=None)
    username: str | None = Field(default=None)


# OPERATIONAL CLASSES


class Enquiries(EnquiriesBaseSchema):
    """Enquiries Schema for Pydantic.

    Inherits from EnquiriesBaseSchema. Add any customization here.
    """

    pass


class Users(UsersBaseSchema):
    """Users Schema for Pydantic.

    Inherits from UsersBaseSchema. Add any customization here.
    """

    pass
