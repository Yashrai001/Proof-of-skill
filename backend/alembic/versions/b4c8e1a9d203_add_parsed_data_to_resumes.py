"""add parsed_data to resumes

Revision ID: b4c8e1a9d203
Revises: da0149e6ed15
Create Date: 2026-12-20 22:58:00.000000
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa


revision: str = 'b4c8e1a9d203'
down_revision: Union[str, None] = 'da0149e6ed15'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('resumes', sa.Column('parsed_data', sa.JSON(), nullable=True))


def downgrade() -> None:
    op.drop_column('resumes', 'parsed_data')

