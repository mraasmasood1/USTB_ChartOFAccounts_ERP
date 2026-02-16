using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace POS.BLL
{
    public class AccountHelper
    {
        public class RegisterUser
        {
            public string Email { get; set; }
            public string Password { get; set; } 
            public string PhoneNumber { get; set; }
            public int UserTypeID { get; set; }
            public string FirstName { get; set; }
            public string LastName { get; set; }
            public int? BusinessID { get; set; }
            public long? CompanyID { get; set; }
            public long? SegmentID { get; set; }
            public string AddedBy { get; set; }
        }
    }
}