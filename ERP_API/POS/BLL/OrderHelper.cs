//using System;
//using System.Collections.Generic;
//using System.Data;
//using System.Linq;
//using System.Web;

//namespace POS.BLL
//{
//    public class OrderHelper
//    {
//        public class OrderTypesHelper
//        {
//            public int OrderTypeID { get; set; }
//            public string OrderTypeTitle { get; set; }
//        }

//        public class UpdateOrderDeliveryStatus
//        {
//            public long? OrderID { get; set; }
//            public int? DeliveryStatusID { get; set; }
//            public string UpdatedBy { get; set; }
//            public string UpdateRemarks { get; set; }
//            public string CancellationReason { get; set; }
//            public List<AddOrderDeliveryDetails> addOrderDeliveryDetails { get; set; }
//        }
//        public class AddOrderDeliveryDetails
//        {
//            public long? OrderProductDetailID { get; set; }
//            public int? DeliverySourceID { get; set; }
//            public long? InventoryID { get; set; }
//            public int? ToBeDeliveredQuantity { get; set; }
//            public int? DeliveredQuantity { get; set; }
//            public string CourierNumber { get; set; }
//            public string VehicleNumber { get; set; }
//            public string DriverNumber { get; set; }
//            public string DriverName { get; set; }
//            public string ContactNumber { get; set; }
//        }


//        public class UpdateOrderPaymentStatus
//        {
//            public long? OrderID { get; set; }
//            public int? PaymentStatusID { get; set; }
//            public string UpdatedBy { get; set; }
//            public string UpdateRemarks { get; set; }
//            public double? PaidAmount { get; set; }
//            public string LedgerDescription { get; set; }
//            public int? PaymentTypeID { get; set; }
//            public string ChequeNumber { get; set; }
//            public DateTime? ChequeDate { get; set; }
//        }
//        public class AddOrder
//        {
//            public int? GeneratorUserID { get; set; }
//            public int? AcquirerUserID { get; set; }
//            public int OrderTypeID { get; set; }
//            public int PaymentTypeID { get; set; }
//            public int PaymentStatusID { get; set; }
//            public string ChequeNumber { get; set; }
//            public DateTime? ChequeDate { get; set; }
//            public string AddedBy { get; set; }
//            public float TotalAmount { get; set; }
//            public float AmountPaid { get; set; }
//            public string LedgerDescription { get; set; }
//            public List<AddOrderDetails> addOrderDetailsList { get; set; }
//        }

//        public class AddOrderDetails
//        {
//            public float? Amount { get; set; }
//            public int TotalItems { get; set; } = 0;
//            public int TotalSaleItems { get; set; } = 0;
//            public float? PurchasePrice { get; set; }
//            public float? SalePrice { get; set; }
//            public long? ProductID { get; set; }
//            public long? InventoryID { get; set; }
//            public int? ProductsPackID { get; set; }
//            public int? PacksCount { get; set; }
//        }
//    }
//}
