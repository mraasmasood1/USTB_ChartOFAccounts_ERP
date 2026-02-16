using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace POS.Models
{
    public class ReconcilationReq
    {
        public long? ReconcilationId { get; set; }
        public long? lvl5CoaId { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string reconcilationTitle { get; set; }
        public double bankStatementBalance { get; set; }
        public List<Detail> ReconcilationDetailList { get; set; }
        //public List<Detail> ReconcilationDetailList = new List<Detail>();
    }

    public class Detail
    {
        public long? ReconcilationDetailId { get; set; }
        public long? ReconciliationId { get; set; }
        public string ReconciliationDescription { get; set; }
        public Nullable<System.DateTime> ReconciliationDate { get; set; }
        public Nullable<double> Amount { get; set; }
        public System.DateTime ReconcilationDetailAddedDateTime { get; set; }
        public bool? ReconcilationDetailStatus { get; set; }
    }
}