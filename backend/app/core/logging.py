"""
Logging configuration for Aeropulse AI.
"""

import logging
import sys


def setup_logging() -> None:
    """
    Configure application-wide logging.
    """

    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        handlers=[
            logging.StreamHandler(sys.stdout)
        ],
    )


logger = logging.getLogger("AeropulseAI")