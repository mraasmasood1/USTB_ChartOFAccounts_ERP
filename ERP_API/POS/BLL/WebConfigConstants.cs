using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Web;

namespace POS.BLL
{
    public class WebConfigConstants
    {
        public const int AdminID = 1;
        public const int SupplierID = 2;
        public const int CustomerID = 3;
        public const int SalesPersonID = 4;
        public const int CashID = 1;
        public const int ChequeID = 3;
        public const int PaidID = 1;
        public const int UnPaidID = 2;
        public const int PartialPaidID = 3;
        public const int PaymentCancelledID = 4;
        public const int PurchaseOrderID = 1;
        public const int SaleOrderID = 2;
        public const int DeliveredID = 1;
        public const int UnDeliveredID = 2;
        public const int PartialDeliveredID = 3;
        public const int DeliveryCancelledID = 4;

        //FUNCTIONS
        public static void EXCEPTION_LOG(string FileName,string ModuleName, object PrintData)
        {
            try
            {
                string filename = HttpContext.Current.Server.MapPath("~/Uploads/Exceptions/") + FileName + ".txt";
                string combinedPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, filename);
                
                using (StreamWriter file = new StreamWriter(combinedPath, true))
                {
                    file.WriteLine("                        ***************************************************************");
                    file.WriteLine("                        (" + ModuleName + ")" + DateTime.Now.ToString());
                    file.WriteLine("                        _______________________________________________________________");
                    file.WriteLine(PrintData.ToString());
                    file.WriteLine("____________________________________________________________________________________________________________________________________");
                }
            }
            catch (Exception ex)
            {

            }
        }
    }
}