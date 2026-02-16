using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace POS.Models
{
    public class BudgetEstimationReq
    {
        public int BudgetEstimationId { get; set; }
        public string Title { get; set; }
        public string PreFYTitle { get; set; }
        public Nullable<int> BdgtTypeId { get; set; }
        public Nullable<int> CrntFYID { get; set; }
        public string CrntFYTitle { get; set; }
        public string NextFYTitle { get; set; }
        public bool BudgetEstimationStatus { get; set; }
        public List<BudgetEstimationDetail> DetailList { get; set; } 
    }


}