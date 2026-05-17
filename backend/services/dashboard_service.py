from backend.models.bin import BinModel

def get_dashboard_statistics():
    """
    Calculate and return dashboard statistics for exactly 2 bins.
    """
    # Get all bins sorted by timestamp (newest first)
    all_bins = BinModel.get_all_bins()
    
    # Filter to get only the latest record for each unique binId, limited to 2 bins
    unique_bins = {}
    for b in all_bins:
        bin_id = b.get('binId')
        if bin_id and bin_id not in unique_bins:
            unique_bins[bin_id] = b
            if len(unique_bins) >= 2:
                break
    
    bins = list(unique_bins.values())
    total_bins = len(bins)
    
    critical_bins = sum(1 for b in bins if b.get('fillLevel', 0) >= 80)
    
    total_fill_level = sum(b.get('fillLevel', 0) for b in bins)
    average_fill_level = total_fill_level / total_bins if total_bins > 0 else 0
    
    # Active alerts based on the 2 bins
    active_alerts = sum(1 for b in bins if b.get('fillLevel', 0) >= 90 or b.get('status') == 'needs_maintenance')
    
    return {
        "totalBins": total_bins,
        "criticalBins": critical_bins,
        "averageFillLevel": round(average_fill_level, 2),
        "activeAlerts": active_alerts
    }
