# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""Cross-venue CEX vs Hyperliquid basis dislocation mean-reversion paper sleeve."""

from hl_quant.apps.cex_dex_basis.config import DEFAULT_CEX_VENUES, STRATEGY_ID, CexDexBasisConfig
from hl_quant.apps.cex_dex_basis.engine import run_cex_dex_basis_paper_tick

__all__ = [
    "DEFAULT_CEX_VENUES",
    "STRATEGY_ID",
    "CexDexBasisConfig",
    "run_cex_dex_basis_paper_tick",
]
