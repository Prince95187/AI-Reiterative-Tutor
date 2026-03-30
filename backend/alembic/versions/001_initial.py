"""Initial migration

Revision ID: 001_initial
Revises:
Create Date: 2024-01-01 00:00:00.000000
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = "001_initial"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Users table
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), primary_key=True, index=True),
        sa.Column("name", sa.String(100), nullable=False),
        sa.Column("email", sa.String(255), unique=True, nullable=False, index=True),
        sa.Column("hashed_password", sa.String(255), nullable=False),
        sa.Column("age", sa.Integer(), nullable=True),
        sa.Column("language", sa.String(10), default="hi"),
        sa.Column("interests", sa.JSON(), default=list),
        sa.Column("xp_points", sa.Integer(), default=0),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
        ),
    )

    # Modules table
    op.create_table(
        "modules",
        sa.Column("id", sa.Integer(), primary_key=True, index=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=True),
        sa.Column("topic", sa.String(255), nullable=False),
        sa.Column("title", sa.String(255), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("learning_style", sa.String(50), default="visual"),
        sa.Column("language", sa.String(10), default="hi"),
        sa.Column("content", sa.JSON(), default=dict),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
        ),
    )

    # Slides table
    op.create_table(
        "slides",
        sa.Column("id", sa.Integer(), primary_key=True, index=True),
        sa.Column(
            "module_id", sa.Integer(), sa.ForeignKey("modules.id"), nullable=False
        ),
        sa.Column("title", sa.String(255), nullable=False),
        sa.Column("content", sa.Text(), nullable=False),
        sa.Column("key_points", sa.JSON(), default=list),
        sa.Column("order_index", sa.Integer(), default=0),
    )

    # Progress table
    op.create_table(
        "progress",
        sa.Column("id", sa.Integer(), primary_key=True, index=True),
        sa.Column(
            "user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=False
        ),
        sa.Column(
            "module_id", sa.Integer(), sa.ForeignKey("modules.id"), nullable=False
        ),
        sa.Column(
            "status",
            sa.Enum("not_started", "in_progress", "completed", name="progressstatus"),
            default="not_started",
        ),
        sa.Column("score", sa.Float(), default=0.0),
        sa.Column("attempts", sa.Integer(), default=0),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
        ),
    )

    # Evaluations table
    op.create_table(
        "evaluations",
        sa.Column("id", sa.Integer(), primary_key=True, index=True),
        sa.Column(
            "module_id", sa.Integer(), sa.ForeignKey("modules.id"), nullable=False
        ),
        sa.Column("question", sa.Text(), nullable=False),
        sa.Column("user_answer", sa.Text(), nullable=True),
        sa.Column("is_correct", sa.Boolean(), default=False),
        sa.Column("confidence_score", sa.Float(), default=0.0),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
        ),
    )


def downgrade() -> None:
    op.drop_table("evaluations")
    op.drop_table("progress")
    op.drop_table("slides")
    op.drop_table("modules")
    op.drop_table("users")
    op.execute("DROP TYPE IF EXISTS progressstatus")
