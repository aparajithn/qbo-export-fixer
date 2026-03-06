import pandas as pd
from typing import List, Dict, Any, Tuple
import logging

logger = logging.getLogger(__name__)


class DataValidator:
    """Validates exported data for accuracy and consistency"""
    
    def validate_general_ledger(self, data: List[Dict[str, Any]]) -> Tuple[str, Dict[str, Any]]:
        """
        Validate general ledger data
        Returns: (status, validation_notes)
        """
        if not data:
            return ("failed", {"errors": ["No data to validate"]})
        
        df = pd.DataFrame(data)
        errors = []
        warnings = []
        
        # Check 1: Debits should equal Credits
        total_debits = df['Debit'].sum()
        total_credits = df['Credit'].sum()
        
        difference = abs(total_debits - total_credits)
        if difference > 0.01:  # Allow for small rounding errors
            errors.append(
                f"Debits ({total_debits:.2f}) do not equal Credits ({total_credits:.2f}). Difference: {difference:.2f}"
            )
        
        # Check 2: Look for null/missing account names
        null_accounts = df[df['Account'].isna() | (df['Account'] == '')].shape[0]
        if null_accounts > 0:
            warnings.append(f"{null_accounts} transactions have missing account names")
        
        # Check 3: Check for duplicate transactions (same date, num, amount)
        duplicates = df.duplicated(subset=['Date', 'Num', 'Debit', 'Credit'], keep=False)
        if duplicates.any():
            warnings.append(f"{duplicates.sum()} potential duplicate transactions found")
        
        # Determine status
        if errors:
            status = "failed"
        elif warnings:
            status = "warnings"
        else:
            status = "passed"
        
        return (status, {
            "errors": errors,
            "warnings": warnings,
            "total_debits": total_debits,
            "total_credits": total_credits,
            "row_count": len(data)
        })
    
    def validate_profit_loss(self, data: List[Dict[str, Any]]) -> Tuple[str, Dict[str, Any]]:
        """
        Validate P&L data
        Returns: (status, validation_notes)
        """
        if not data:
            return ("failed", {"errors": ["No data to validate"]})
        
        df = pd.DataFrame(data)
        errors = []
        warnings = []
        
        # Check 1: Look for known P&L line items
        required_accounts = ["Revenue", "Net Income"]
        missing_accounts = [acc for acc in required_accounts if acc not in df['Account'].values]
        
        if missing_accounts:
            warnings.append(f"Missing expected accounts: {', '.join(missing_accounts)}")
        
        # Check 2: Validate that totals are correctly calculated
        # (This would require parsing the hierarchical structure, simplified for MVP)
        if "Net Income" in df['Account'].values:
            net_income = df[df['Account'] == "Net Income"]['Amount'].iloc[0]
            revenue_accounts = df[df['Account'].str.contains('Revenue', case=False, na=False)]
            expense_accounts = df[df['Account'].str.contains('Expense|Cost', case=False, na=False)]
            
            calculated_net = revenue_accounts['Amount'].sum() + expense_accounts['Amount'].sum()
            
            # Check if reported net income matches calculated (within 1%)
            if abs(net_income) > 0:
                percent_diff = abs((calculated_net - net_income) / net_income) * 100
                if percent_diff > 1:
                    warnings.append(
                        f"Net Income calculation mismatch: reported {net_income:.2f}, calculated {calculated_net:.2f}"
                    )
        
        # Determine status
        if errors:
            status = "failed"
        elif warnings:
            status = "warnings"
        else:
            status = "passed"
        
        return (status, {
            "errors": errors,
            "warnings": warnings,
            "row_count": len(data)
        })
    
    def validate_data(self, data: List[Dict[str, Any]], report_type: str) -> Tuple[str, Dict[str, Any]]:
        """Main validation dispatcher"""
        if report_type == "general_ledger":
            return self.validate_general_ledger(data)
        elif report_type in ["profit_loss", "profit_loss_by_class"]:
            return self.validate_profit_loss(data)
        else:
            # Default validation: just check for empty data
            if not data:
                return ("failed", {"errors": ["No data returned"]})
            return ("passed", {"row_count": len(data)})


# Singleton
validator = DataValidator()
