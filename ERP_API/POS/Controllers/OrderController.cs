//using POS.BLL;
//using POS.Models;
//using System;
//using System.Collections.Generic;
//using System.Data;
//using System.Data.SqlClient;
//using System.IO;
//using System.Linq;
//using System.Net;
//using System.Net.Http;
//using System.Threading.Tasks;
//using System.Web;
//using System.Web.Http;

//namespace POS.Controllers
//{
//    [Authorize]
//    [AllowAnonymous]
//    [RoutePrefix("api/Order")]
//    public class OrderController : ApiController
//    {
//        private static int Count = 0;

//        #region PAYMENT

//        // GET api/Order/GetPaymentTypes
//        [HttpGet]
//        [Route("GetPaymentTypes")]
//        public List<ORDER_GET_PAYMENT_TYPES_Result> GetPaymentTypes(int? PaymentTypeID)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_PAYMENT_TYPES(PaymentTypeID).ToList<ORDER_GET_PAYMENT_TYPES_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController"+DateTime.Now.ToString("ddMMyyyy"), "api/Order/GetPaymentTypes",ex.ToString());
//                return null;
//            }
//        }

//        // GET api/Order/GetPaymentStatuses
//        [HttpGet]
//        [Route("GetPaymentStatuses")]
//        public List<ORDER_GET_PAYMENT_STATUSES_Result> GetPaymentStatuses(int? PaymentStatusID)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_PAYMENT_STATUSES(PaymentStatusID).ToList<ORDER_GET_PAYMENT_STATUSES_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("ddMMyyyy"), "api/Order/GetPaymentStatuses", ex.ToString());
//                return null;
//            }
//        }


//        #endregion

//        #region ORDER_TYPES

//        // POST api/Order/AddOrderTypes
//        [HttpPost]
//        [Route("AddOrderTypes")]
//        public string AddOrderTypes(OrderHelper.OrderTypesHelper orderType)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    entities.ORDER_ADD_ORDER_TYPE(orderType.OrderTypeTitle);
//                    return "true";
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/AddOrderTypes", ex.ToString());
//                return "false";
//            }
//        }

//        // POST api/Order/UpdateOrderTypes
//        [HttpPost]
//        [Route("UpdateOrderTypes")]
//        public string UpdateOrderTypes(OrderHelper.OrderTypesHelper orderType)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    entities.ORDER_UPDATE_ORDER_TYPE(orderType.OrderTypeTitle, orderType.OrderTypeID);
//                    return "true";
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/UpdateOrderTypes", ex.ToString());
//                return "false";
//            }
//        }

//        // POST api/Order/DeleteOrderTypes
//        [HttpPost]
//        [Route("DeleteOrderTypes")]
//        public string DeleteOrderTypes(OrderHelper.OrderTypesHelper orderType)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    entities.ORDER_DELETE_ORDER_TYPE(orderType.OrderTypeID);
//                    return "true";
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/UpdateOrderTypes", ex.ToString());
//                return "false";
//            }
//        }


//        // GET api/Order/GetOrderTypes
//        [HttpGet]
//        [Route("GetOrderTypes")]
//        public List<ORDER_GET_ORDER_TYPES_Result> GetOrderTypes(int? OrderTypeID)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_ORDER_TYPES(OrderTypeID).ToList<ORDER_GET_ORDER_TYPES_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetOrderTypes", ex.ToString());
//                return null;
//            }
//        }

//        #endregion

//        #region ORDER_DELIVERY

        
//        // GET api/Order/GetDeliveryStatuses
//        [HttpGet]
//        [Route("GetDeliveryStatuses")]
//        public List<CONSTANTS_GET_DELIVERY_STATUSES_Result> GetDeliveryStatuses()
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.CONSTANTS_GET_DELIVERY_STATUSES().ToList<CONSTANTS_GET_DELIVERY_STATUSES_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetDeliveryStatuses", ex.ToString());
//                return null;
//            }
//        }

//        // GET api/Order/GetDeliverySources
//        [HttpGet]
//        [Route("GetDeliverySources")]
//        public List<CONSTANTS_GET_DELIVERY_SOURCES_Result> GetDeliverySources()
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.CONSTANTS_GET_DELIVERY_SOURCES().ToList<CONSTANTS_GET_DELIVERY_SOURCES_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetDeliverySources", ex.ToString());
//                return null;
//            }
//        }

//        #endregion

//        #region ORDER

//        // POST api/Order/AddOrderAndUpdateInventory
//        [HttpPost]
//        [Route("AddOrderAndUpdateInventory")]
//        public string AddOrderAndUpdateInventory(OrderHelper.AddOrder order)
//        {
//            try
//            {
//                int CustomOrderTypeID = 0;   //CustomVariable To Handle if-else of StoredProcedures (No matter values in tables Are changed Further , this will work fine)
//                int CustomPaymentStatusID = 0; //CustomVariable To Handle if-else of StoredProcedures (No matter values in tables Are changed Further , this will work fine)
//                //int PacksCount = 0;

//                string OrderNumber = DateTime.Now.ToString("yyMMddHHmmff");

//                if (order.OrderTypeID == WebConfigConstants.PurchaseOrderID)
//                {
//                    CustomOrderTypeID = 1;
//                }
//                else if (order.OrderTypeID == WebConfigConstants.SaleOrderID)
//                {
//                    CustomOrderTypeID = 2;
//                }

//                if (order.PaymentStatusID == WebConfigConstants.PaidID)
//                {
//                    CustomPaymentStatusID = 1;
//                }
//                else if (order.PaymentStatusID == WebConfigConstants.PartialPaidID)
//                {
//                    CustomPaymentStatusID = 3;
//                }

//                using (DataTable dt = new DataTable())
//                {
//                    var OrderNumbr = new SqlParameter("@OrderNumber", OrderNumber);
//                    var GeneratorUserID = new SqlParameter("@GeneratorUserID", order.GeneratorUserID);
//                    var AcquirerUserID = new SqlParameter("@AcquirerUserID", order.AcquirerUserID);
//                    var OrderTypeID = new SqlParameter("@OrderTypeID", order.OrderTypeID);
//                    var PaymentTypeID = new SqlParameter("@PaymentTypeID", order.PaymentTypeID);
//                    var PaymentStatusID = new SqlParameter("@PaymentStatusID", order.PaymentStatusID);
//                    var ChequeNumber = new SqlParameter("@ChequeNumber", order.ChequeNumber);
//                    var ChequeDate = new SqlParameter("@ChequeDate", order.ChequeDate);
//                    var AddedBy = new SqlParameter("@AddedBy", order.AddedBy);
//                    var CustomOrderType = new SqlParameter("@CustomOrderTypeID", CustomOrderTypeID);
//                    var CustomPaymentStatus = new SqlParameter("@CustomPaymentStatusID", CustomPaymentStatusID);
//                    var TotalAmount = new SqlParameter("@TotalAmount", order.TotalAmount);
//                    var AmountPaid = new SqlParameter("@AmountPaid", order.AmountPaid);
//                    var Description = new SqlParameter("@Description", order.LedgerDescription);

//                    //Converting User-Sent 'NULL' values INTO 'DB-NULL' value -> REQUIREMENT OF ExecuteSqlCommand
//                    ChequeNumber.Value = (object)order.ChequeNumber ?? DBNull.Value;
//                    ChequeDate.Value = (object)order.ChequeDate ?? DBNull.Value;
//                    AddedBy.Value = (object)order.AddedBy ?? DBNull.Value;
//                    Description.Value = (object)order.LedgerDescription ?? DBNull.Value;

//                    dt.Columns.AddRange(new DataColumn[8] {
//                                new DataColumn("Amount", typeof(float)),
//                                new DataColumn("TotalItems", typeof(int)),
//                                new DataColumn("PurchasePrice",typeof(float)),
//                                new DataColumn("SalePrice",typeof(float)),
//                                new DataColumn("ProductID",typeof(long)),
//                                new DataColumn("InventoryID",typeof(long)),
//                                new DataColumn("ProductsPackID",typeof(int)),
//                                new DataColumn("PacksCount",typeof(int)),
//                    });

//                    if (order.addOrderDetailsList.Count > 0 && order.addOrderDetailsList != null)
//                    {
//                        foreach (var addOrderDetails in order.addOrderDetailsList)
//                        {
//                            if (CustomOrderTypeID == 2)   // For Sale Order Only
//                            {
//                                if (addOrderDetails.PacksCount == null || addOrderDetails.PacksCount == 0)
//                                {
//                                    addOrderDetails.PacksCount = addOrderDetails.TotalItems;
//                                }
//                                if ( addOrderDetails.TotalSaleItems != 0)
//                                {
//                                    addOrderDetails.TotalItems = addOrderDetails.TotalSaleItems;
//                                }
//                            }
//                            dt.Rows.Add(addOrderDetails.Amount, addOrderDetails.TotalItems, addOrderDetails.PurchasePrice, addOrderDetails.SalePrice,
//                                        addOrderDetails.ProductID, addOrderDetails.InventoryID, addOrderDetails.ProductsPackID, addOrderDetails.PacksCount);

//                        }
//                        var orderProductDetailsList = new SqlParameter("@orderProductDetails", SqlDbType.Structured);
//                        orderProductDetailsList.TypeName = "dbo.ORDER_PRODUCT_DETAILS";
//                        orderProductDetailsList.Value = dt;

//                        using (Entities entities2 = new Entities())
//                        {
//                            string command = "EXEC ORDER_ADD_ORDER_AND_UPDATE_INVENTORY @OrderNumber,@GeneratorUserID, @AcquirerUserID,@OrderTypeID,@PaymentTypeID,@PaymentStatusID,@ChequeNumber,@ChequeDate,@AddedBy,@CustomOrderTypeID,@CustomPaymentStatusID,@TotalAmount,@AmountPaid,@Description,@orderProductDetails";
//                            entities2.Database.ExecuteSqlCommand(command, OrderNumbr, GeneratorUserID, AcquirerUserID, OrderTypeID, PaymentTypeID, PaymentStatusID, ChequeNumber, ChequeDate, AddedBy, CustomOrderType, CustomPaymentStatus, TotalAmount, AmountPaid, Description, orderProductDetailsList);
//                        }
//                    }
//                }
//                return "true";
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/AddOrderAndUpdateInventory", ex.ToString());
//                return "false";
//            }
//        }

//        // POST api/Order/UpdateDeliveryStatusByOrderIdAndDeliveryStatusID
//        [HttpPost]
//        [Route("UpdateDeliveryStatusByOrderIdAndDeliveryStatusID")]
//        public string UpdateDeliveryStatusByOrderIdAndDeliveryStatusID(OrderHelper.UpdateOrderDeliveryStatus order)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    int CustomDeliveryStatusID = 0; //CustomVariable To Handle if-else of StoredProcedures (No matter values in tables Are changed Further , this will work fine)
//                    if (order.DeliveryStatusID == WebConfigConstants.DeliveredID)
//                    {
//                        CustomDeliveryStatusID = 1;
//                    }
//                    else if (order.DeliveryStatusID == WebConfigConstants.PartialDeliveredID)
//                    {
//                        CustomDeliveryStatusID = 3;
//                    }

//                    using (DataTable dt = new DataTable())
//                    {
//                        var OrderID = new SqlParameter("@OrderID", order.OrderID);
//                        var DeliveryStatusID = new SqlParameter("@DeliveryStatusID", order.DeliveryStatusID);
//                        var UpdatedBy = new SqlParameter("@UpdatedBy", order.UpdatedBy);
//                        var UpdateRemarks = new SqlParameter("@UpdateRemarks", order.UpdateRemarks);
//                        var CancellationReason = new SqlParameter("@CancellationReason", order.CancellationReason);
//                        var CustomDeliveryStatusIDD = new SqlParameter("@CustomDeliveryStatusID", CustomDeliveryStatusID);

//                        //Converting User-Sent 'NULL' values INTO 'DB-NULL' value -> REQUIREMENT OF ExecuteSqlCommand
//                        OrderID.Value = (object)order.OrderID ?? DBNull.Value;
//                        DeliveryStatusID.Value = (object)order.DeliveryStatusID ?? DBNull.Value;
//                        UpdatedBy.Value = (object)order.UpdatedBy ?? DBNull.Value;
//                        UpdateRemarks.Value = (object)order.UpdateRemarks ?? DBNull.Value;
//                        CancellationReason.Value = (object)order.CancellationReason ?? DBNull.Value;

//                        dt.Columns.AddRange(new DataColumn[10] {
//                                new DataColumn("OrderProductDetailID", typeof(long)),
//                                new DataColumn("DeliverySourceID", typeof(int)),
//                                new DataColumn("InventoryID",typeof(long)),
//                                new DataColumn("ToBeDeliveredQuantity",typeof(int)),
//                                new DataColumn("DeliveredQuantity",typeof(int)),
//                                new DataColumn("CourierNumber",typeof(string)),
//                                new DataColumn("VehicleNumber",typeof(string)),
//                                new DataColumn("DriverNumber",typeof(string)),
//                                new DataColumn("DriverName",typeof(string)),
//                                new DataColumn("ContactNumber",typeof(string)),
//                    });

//                        if (order.addOrderDeliveryDetails.Count > 0 && order.addOrderDeliveryDetails != null)
//                        {
//                            foreach (var addOrderDeliveryDetails in order.addOrderDeliveryDetails)
//                            {
//                                dt.Rows.Add(addOrderDeliveryDetails.OrderProductDetailID, addOrderDeliveryDetails.DeliverySourceID, addOrderDeliveryDetails.InventoryID, 
//                                            addOrderDeliveryDetails.ToBeDeliveredQuantity,addOrderDeliveryDetails.DeliveredQuantity, addOrderDeliveryDetails.CourierNumber, 
//                                            addOrderDeliveryDetails.VehicleNumber, addOrderDeliveryDetails.DriverNumber, addOrderDeliveryDetails.DriverName, 
//                                            addOrderDeliveryDetails.ContactNumber);
//                            }
//                            var OrderProductDeliveryList = new SqlParameter("@OrderProductDeliveryList", SqlDbType.Structured);
//                            OrderProductDeliveryList.TypeName = "dbo.ORDER_PRODUCT_DELIVERIES";
//                            OrderProductDeliveryList.Value = dt;

//                            using (Entities entities2 = new Entities())
//                            {
//                                string command = "EXEC ORDER_UPDATE_DELIVERY_STATUS_BY_ORDER_ID_AND_DELIVERY_STATUS_ID @OrderID,@DeliveryStatusID,@UpdatedBy,@UpdateRemarks,@CancellationReason,@CustomDeliveryStatusID,@OrderProductDeliveryList";
//                                entities2.Database.ExecuteSqlCommand(command, OrderID, DeliveryStatusID, UpdatedBy, UpdateRemarks, CancellationReason, CustomDeliveryStatusIDD, OrderProductDeliveryList);
//                            }
//                        }
//                    }
//                    return "true";
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/UpdateDeliveryStatusByOrderIdAndDeliveryStatusID", ex.ToString());
//                return "false";
//            }
//        }



//        // POST api/Order/UpdatePaymentStatusByOrderIdAndPaymentStatusID
//        [HttpPost]
//        [Route("UpdatePaymentStatusByOrderIdAndPaymentStatusID")]
//        public string UpdatePaymentStatusByOrderIdAndPaymentStatusID(OrderHelper.UpdateOrderPaymentStatus order)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    int CustomPaymentStatusID = 0; //CustomVariable To Handle if-else of StoredProcedures (No matter values in tables Are changed Further , this will work fine)
//                    if (order.PaymentStatusID == WebConfigConstants.PaidID)
//                    {
//                        CustomPaymentStatusID = 1;
//                    }
//                    else if (order.PaymentStatusID == WebConfigConstants.PartialPaidID)
//                    {
//                        CustomPaymentStatusID = 3;
//                    }

//                    entities.ORDER_UPDATE_PAYMENT_STATUS_BY_ORDER_ID_AND_PAYMENT_STATUS_ID(order.OrderID, order.PaymentStatusID, order.UpdatedBy, order.UpdateRemarks, order.LedgerDescription, order.PaidAmount, CustomPaymentStatusID, order.PaymentTypeID, order.ChequeNumber, order.ChequeDate);
//                    return "true";
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/UpdatePaymentStatusByOrderIdAndPaymentStatusID", ex.ToString());
//                return "false";
//            }
//        }

//        // GET api/Order/GetOrdersByOrderTypePaymentTypeAndPaymentStatus
//        [HttpGet]
//        [Route("GetOrdersByOrderTypePaymentTypeAndPaymentStatus")]
//        public List<ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS_Result> GetOrdersByOrderTypePaymentTypeAndPaymentStatus(int? orderTypeID, int? paymentTypeID, int? paymentStatusID, string orderNumber, int? pageSize, int? pageNumber, int? userID, int? userTypeID, int? deliveryStatusID)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    if (userTypeID == WebConfigConstants.CustomerID && userID != null)
//                    {
//                        return entities.ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS(orderTypeID, paymentTypeID, paymentStatusID, orderNumber, pageNumber, pageSize, deliveryStatusID).Where(a => a.AcquirerUserID == userID).ToList<ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS_Result>();
//                    }
//                    else if (userTypeID == WebConfigConstants.SalesPersonID && userID != null)
//                    {
//                        return entities.ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS(orderTypeID, paymentTypeID, paymentStatusID, orderNumber, pageNumber, pageSize, deliveryStatusID).Where(a => a.GeneratorUserID == userID).ToList<ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS_Result>();
//                    }
//                    return entities.ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS(orderTypeID, paymentTypeID, paymentStatusID, orderNumber, pageNumber, pageSize, deliveryStatusID).ToList<ORDER_GET_ORDERS_BY_ORDER_TYPE_PAYMENT_TYPE_AND_PAYMENT_STATUS_Result>();

//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetOrdersByOrderTypePaymentTypeAndPaymentStatus", ex.ToString());
//                return null;
//            }
//        }


//        #endregion

//        #region ORDER_PRODUCT_DELIVERY


//        // GET api/Order/GetOrderProductDeliveryDetailsByOrderId
//        [HttpGet]
//        [Route("GetOrderProductDeliveryDetailsByOrderId")]
//        public List<ORDER_GET_ORDER_DELIVERY_DETAILS_BY_ORDER_ID_Result> GetOrderProductDeliveryDetailsByOrderId(long? orderID, int? pageNumber, int? pageSize)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_ORDER_DELIVERY_DETAILS_BY_ORDER_ID(orderID, pageNumber, pageSize).ToList<ORDER_GET_ORDER_DELIVERY_DETAILS_BY_ORDER_ID_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetOrderProductDeliveryDetailsByOrderId", ex.ToString());
//                return null;
//            }
//        }


//        #endregion

//        #region ORDER_PRODUCT_DETAILS


//        // GET api/Order/GetOrderProductDetailsByOrderId
//        [HttpGet]
//        [Route("GetOrderProductDetailsByOrderId")]
//        public List<ORDER_GET_ORDER_PRODUCT_DETAILS_BY_ORDER_ID_Result> GetOrderProductDetailsByOrderId(long? orderID, int? pageNumber, int? pageSize)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_ORDER_PRODUCT_DETAILS_BY_ORDER_ID(orderID, pageNumber, pageSize).ToList<ORDER_GET_ORDER_PRODUCT_DETAILS_BY_ORDER_ID_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetOrderProductDetailsByOrderId", ex.ToString());
//                return null;
//            }
//        }


//        #endregion

//        #region LEDGER
//        // GET api/Order/GetLedgerTransactionsByOrderID
//        [HttpGet]
//        [Route("GetLedgerTransactionsByOrderID")]
//        public List<ORDER_GET_LEDGER_TRANSACTIONS_BY_ORDER_ID_Result> GetLedgerTransactionsByOrderID(long? orderID)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_LEDGER_TRANSACTIONS_BY_ORDER_ID(orderID).ToList<ORDER_GET_LEDGER_TRANSACTIONS_BY_ORDER_ID_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetLedgerTransactionsByOrderID", ex.ToString());
//                return null;
//            }
//        }
//        #endregion

//        #region INVENTORY

//        // GET api/Order/GetInventoryProducts
//        [HttpGet]
//        [Route("GetInventoryProducts")]
//        public List<ORDER_GET_INVENTORY_PRODUCTS_BY_PRODUCT_CATEGORY_ID_AND_PRODUCT_TITLE_Result> GetInventoryProducts(int? productCategoryID, string searchQuery, int? pageNumber, int? pageSize)
//        {
//            try
//            {
//                using (Entities entities = new Entities())
//                {
//                    return entities.ORDER_GET_INVENTORY_PRODUCTS_BY_PRODUCT_CATEGORY_ID_AND_PRODUCT_TITLE(productCategoryID, searchQuery, pageNumber, pageSize).ToList<ORDER_GET_INVENTORY_PRODUCTS_BY_PRODUCT_CATEGORY_ID_AND_PRODUCT_TITLE_Result>();
//                }
//            }
//            catch (Exception ex)
//            {
//                WebConfigConstants.EXCEPTION_LOG("OrderController" + DateTime.Now.ToString("yyMMdd"), "api/Order/GetInventoryProducts", ex.ToString());
//                return null;
//            }
//        }

//        #endregion

//        #region FileUploading

//        [HttpPost]
//        [AllowAnonymous]
//        [Route("UploadUserImage")]
//        public async Task<object> UploadUserImage()
//        {
//            Count = 0;
//            if (!Request.Content.IsMimeMultipartContent("form-data"))
//            {
//                throw new HttpResponseException
//                 (Request.CreateResponse(HttpStatusCode.UnsupportedMediaType));
//            }
//            NamedMultipartFormDataStreamProvider streamProvider = new NamedMultipartFormDataStreamProvider(HttpContext.Current.Server.MapPath("~/Uploads/Users/Images/"));
//            await Request.Content.ReadAsMultipartAsync(streamProvider);

//            return new
//            {
//                FileNames = streamProvider.FileData.Select(entry => Path.GetFileName(entry.LocalFileName)),
//            };
//        }

//        private class NamedMultipartFormDataStreamProvider : MultipartFormDataStreamProvider
//        {
//            public NamedMultipartFormDataStreamProvider(string fileName) : base(fileName)
//            {
//            }

//            public override string GetLocalFileName(System.Net.Http.Headers.HttpContentHeaders headers)
//            {
//                string fileName = base.GetLocalFileName(headers);
//                if (!string.IsNullOrEmpty(headers.ContentDisposition.FileName))
//                {
//                    fileName = headers.ContentDisposition.FileName;
//                }
//                if (fileName.StartsWith("\"") && fileName.EndsWith("\""))
//                {
//                    fileName = fileName.Trim('"');
//                }
//                if (fileName.Contains(@"/") || fileName.Contains(@"\"))
//                {
//                    fileName = Path.GetFileName(fileName);
//                }
//                var ext = fileName.Split('.');
//                int len = ext.Length;

//                fileName = System.DateTime.Now.ToString("yyyyMMddHHmmssms") + Count + "." + ext[len - 1];

//                Count++;
//                return fileName;
//            }
//        }

//        #endregion
//    }
//}
