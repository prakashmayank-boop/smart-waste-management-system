from backend.models.bin import BinModel
from datetime import datetime

class PredictionService:
    @staticmethod
    def calculate_predictions():
        bins = BinModel.get_all_bins()
        
        # Group by binId (limited to 2 unique bins for this project)
        bin_history = {}
        unique_bin_ids = []
        for bin_doc in bins:
            bin_id = bin_doc.get("binId")
            if not bin_id:
                continue
            if bin_id not in bin_history:
                if len(unique_bin_ids) >= 2:
                    continue
                unique_bin_ids.append(bin_id)
                bin_history[bin_id] = []
            bin_history[bin_id].append(bin_doc)
            
        predictions = []
        overall_fill_sum = 0
        total_bins_counted = 0
        critical_bins_count = 0
        
        for bin_id, history in bin_history.items():
            # Sort chronologically (oldest first)
            history.sort(key=lambda x: x.get("timestamp", datetime.min))
            
            latest = history[-1]
            current_fill = latest.get("fillLevel", 0)
            
            overall_fill_sum += current_fill
            total_bins_counted += 1
            
            if current_fill >= 80:
                critical_bins_count += 1
            
            # Default values
            overflow_time = "Unknown"
            growth_rate = 0
            
            # If we have at least 2 records, calculate rate
            if len(history) >= 2:
                prev = history[-2]
                prev_fill = prev.get("fillLevel", 0)
                
                t_latest = latest.get("timestamp")
                t_prev = prev.get("timestamp")
                
                if t_latest and t_prev and t_latest > t_prev:
                    time_diff_hours = (t_latest - t_prev).total_seconds() / 3600
                    if time_diff_hours > 0:
                        fill_diff = current_fill - prev_fill
                        growth_rate = fill_diff / time_diff_hours # % per hour
                        
                        if growth_rate > 0 and current_fill < 100:
                            remaining_fill = 100 - current_fill
                            hours_to_overflow = remaining_fill / growth_rate
                            overflow_time = f"{round(hours_to_overflow, 1)} hours"
                        elif current_fill >= 100:
                            overflow_time = "Overflowing now!"
                        else:
                            overflow_time = "Safe (no growth)"
                            
            if overflow_time == "Unknown":
                if current_fill >= 100:
                    overflow_time = "Overflowing now!"
                else:
                    overflow_time = "Safe (Monitoring)"
                    
            risk_level = "Safe"
            message = f"Bin {bin_id} is operating normally."
            if current_fill >= 80:
                risk_level = "Critical"
                message = f"Bin {bin_id} is near overflow! Empty soon."
            elif current_fill >= 50:
                risk_level = "Medium"
                message = f"Bin {bin_id} is filling up."

            predictions.append({
                "binId": bin_id,
                "currentFill": current_fill,
                "predictedOverflowTime": overflow_time,
                "riskLevel": risk_level,
                "message": message,
                "growthRatePerHour": round(growth_rate, 2)
            })

        # Calculate insights
        avg_fill = round(overall_fill_sum / total_bins_counted, 1) if total_bins_counted > 0 else 0
        
        # Determine most critical bin
        most_critical = None
        if predictions:
            # Sort by currentFill descending
            sorted_preds = sorted(predictions, key=lambda x: x["currentFill"], reverse=True)
            most_critical = sorted_preds[0] if sorted_preds[0]["currentFill"] > 0 else None

        insights = {
            "averageFill": avg_fill,
            "criticalBinsCount": critical_bins_count,
            "mostCriticalBin": most_critical["binId"] if most_critical else "None",
            "overallTrend": "Increasing" if avg_fill > 50 else "Stable" # simplified trend
        }

        return {
            "predictions": predictions,
            "insights": insights
        }
