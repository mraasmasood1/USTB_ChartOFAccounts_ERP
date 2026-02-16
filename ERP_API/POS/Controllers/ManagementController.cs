using Microsoft.AspNet.Identity;
using POS.BLL;
using POS.Models;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;

namespace POS.Controllers
{
    [Authorize]
    //[AllowAnonymous]
    [RoutePrefix("api/Management")]
    public class ManagementController : ApiController
    {
        private static int Count = 0;

        #region COMPANY_HOME_CURRENCIES

        // POST api/Management/AddEditOrDeleteCompanyHomeCurrencies
        [HttpPost]
        [Route("AddEditOrDeleteCompanyHomeCurrencies")]
        public string AddEditOrDeleteCompanyHomeCurrencies(ManagementHelper.AddOrEditCompanyHomeCurrencies obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.CompanyHomeCurrencyID != null)
                    {
                        entities.UPDATE_COMPANY_HOME_CURRENCIES(obj.CompanyHomeCurrencyID, obj.CompanyHomeCurrencyTitle, obj.CompanyHomeCurrencyUpdatedBy, obj.CompanyHomeCurrencyStatus);
                    }
                    else
                    {
                        entities.ADD_COMPANY_HOME_CURRENCIES(obj.CompanyHomeCurrencyTitle, obj.CompanyHomeCurrencyAddedBy);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/AddEditOrDeleteCompanyHomeCurrencies", ex.ToString());
                return "false";
            }
        }


        // GET api/Management/GetCompanyHomeCurrencies
        [HttpGet]
        [Route("GetCompanyHomeCurrencies")]
        public List<GET_COMPANY_HOME_CURRENCIES_Result> GetCompanyHomeCurrencies()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_COMPANY_HOME_CURRENCIES().ToList<GET_COMPANY_HOME_CURRENCIES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetCompanyHomeCurrencies", ex.ToString());
                return null;
            }
        }



        #endregion

        #region COMPANY_TYPES

        // POST api/Management/AddEditOrDeleteCompanyTypes
        [HttpPost]
        [Route("AddEditOrDeleteCompanyTypes")]
        public string AddEditOrDeleteCompanyTypes(ManagementHelper.AddOrEditCompanyTypes obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.CompanyTypeID != null)
                    {
                        entities.UPDATE_COMPANY_TYPES(obj.CompanyTypeID, obj.CompanyTypeTitle, obj.CompanyTypeUpdatedBy, obj.CompanyTypeStatus);
                    }
                    else
                    {
                        entities.ADD_COMPANY_TYPES( obj.CompanyTypeTitle, obj.CompanyTypeAddedBy);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/AddEditOrDeleteCompanyTypes", ex.ToString());
                return "false";
            }
        }


        // GET api/Management/GetCompanyTypes
        [HttpGet]
        [Route("GetCompanyTypes")]
        public List<GET_COMPANY_TYPES_Result> GetCompanyTypes()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_COMPANY_TYPES().ToList<GET_COMPANY_TYPES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetCompanyTypes", ex.ToString());
                return null;
            }
        }



        #endregion

        #region COUNTRIES

        // POST api/Management/AddEditOrDeleteCountry
        [HttpPost]
        [Route("AddEditOrDeleteCountry")]
        public string AddEditOrDeleteCountry(ManagementHelper.AddOrEditCountries obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.CountryID != null)
                    {
                        entities.UPDATE_COUNTRY(obj.CountryID, obj.CountryTitle, obj.Status);
                    }
                    else
                    {
                        entities.ADD_COUNTRY(obj.CountryTitle);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/AddEditOrDeleteCountry", ex.ToString());
                return "false";
            }
        }


        // GET api/Management/GetCountries
        [HttpGet]
        [Route("GetCountries")]
        public List<GET_COUNTRIES_Result> GetCountries(string SearchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_COUNTRIES(SearchQuery).ToList<GET_COUNTRIES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetCountries", ex.ToString());
                return null;
            }
        }



        #endregion

        #region STATES

        // POST api/Management/AddEditOrDeleteState
        [HttpPost]
        [Route("AddEditOrDeleteState")]
        public string AddEditOrDeleteState(ManagementHelper.AddOrEditStates obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.StateID != null)
                    {
                        entities.UPDATE_STATE(obj.StateID, obj.StateTitle, obj.CountryID, obj.Status);
                    }
                    else
                    {
                        entities.ADD_STATE(obj.StateTitle,obj.CountryID);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/AddEditOrDeleteState", ex.ToString());
                return "false";
            }
        }


        // GET api/Management/GetStates
        [HttpGet]
        [Route("GetStates")]
        public List<GET_STATES_BY_COUNTRY_ID_Result> GetStates(int? CountryID,string SearchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_STATES_BY_COUNTRY_ID(CountryID, SearchQuery).ToList<GET_STATES_BY_COUNTRY_ID_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetStates", ex.ToString());
                return null;
            }
        }



        #endregion

        #region CITIES

        // POST api/Management/AddEditOrDeleteCity
        [HttpPost]
        [Route("AddEditOrDeleteCity")]
        public string AddEditOrDeleteCity(ManagementHelper.AddOrEditCities obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.CityID != null)
                    {
                        entities.UPDATE_CITY(obj.CityID, obj.CityTitle, obj.StateID, obj.Status);
                    }
                    else
                    {
                        entities.ADD_CITY(obj.CityTitle, obj.StateID);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/AddEditOrDeleteCity", ex.ToString());
                return "false";
            }
        }


        // GET api/Management/GetCitiesByStateID
        [HttpGet]
        [Route("GetCitiesByStateID")]
        public List<GET_CITIES_BY_STATE_ID_Result> GetCitiesByStateID(int? StateID, string SearchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CITIES_BY_STATE_ID(StateID, SearchQuery).ToList<GET_CITIES_BY_STATE_ID_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetCitiesByStateID", ex.ToString());
                return null;
            }
        }



        #endregion

        #region AREAS

        // POST api/Management/AddEditOrDeleteArea
        [HttpPost]
        [Route("AddEditOrDeleteArea")]
        public string AddEditOrDeleteArea(ManagementHelper.AddOrEditAreas obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.AreaID != null)
                    {
                        entities.UPDATE_AREA(obj.AreaID, obj.AreaTitle, obj.CityID, obj.Status);
                    }
                    else
                    {
                        entities.ADD_AREA(obj.AreaTitle, obj.CityID);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/AddEditOrDeleteArea", ex.ToString());
                return "false";
            }
        }


        // GET api/Management/GetAreasByCityID
        [HttpGet]
        [Route("GetAreasByCityID")]
        public List<GET_AREAS_BY_CITY_ID_Result> GetAreasByCityID(int? CityID, string SearchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_AREAS_BY_CITY_ID(CityID, SearchQuery).ToList<GET_AREAS_BY_CITY_ID_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetAreasByCityID", ex.ToString());
                return null;
            }
        }



        #endregion

        #region TYPES

        
        // GET api/Management/GetBudgetTypes
        [HttpGet]
        [Route("GetBudgetTypes")]
        public List<GET_BUDGET_TYPES_Result> GetBudgetTypes()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_BUDGET_TYPES().ToList<GET_BUDGET_TYPES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetBudgetTypes", ex.ToString());
                return null;
            }
        }

        // GET api/Management/GetVoucherTypes
        [HttpGet]
        [Route("GetVoucherTypes")]
        public List<GET_VOUCHER_TYPES_Result> GetVoucherTypes()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_VOUCHER_TYPES().ToList<GET_VOUCHER_TYPES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetVoucherTypes", ex.ToString());
                return null;
            }
        }

        // GET api/Management/GetTransactionTypes
        [HttpGet]
        [Route("GetTransactionTypes")]
        public List<GET_TRANSACTION_TYPES_Result> GetTransactionTypes()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_TRANSACTION_TYPES().ToList<GET_TRANSACTION_TYPES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetTransactionTypes", ex.ToString());
                return null;
            }
        }


        // GET api/Management/GetChartOfAccountLevels
        [HttpGet]
        [Route("GetChartOfAccountLevels")]
        public List<GET_CHART_OF_ACCOUNT_LEVELS_Result> GetChartOfAccountLevels()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CHART_OF_ACCOUNT_LEVELS().ToList<GET_CHART_OF_ACCOUNT_LEVELS_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetChartOfAccountLevels", ex.ToString());
                return null;
            }
        }

        // GET api/Management/GetApprovalTypes
        [HttpGet]
        [Route("GetApprovalTypes")]
        public List<GET_APPROVAL_TYPES_Result> GetApprovalTypes()
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_APPROVAL_TYPES().ToList<GET_APPROVAL_TYPES_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("ManagementController" + DateTime.Now.ToString("yyMMdd"), "api/Management/GetApprovalTypes", ex.ToString());
                return null;
            }
        }

        

        #endregion

        #region FILE_UPLOADING

        [HttpPost]
        [AllowAnonymous]
        [Route("UploadUserImage")]
        public async Task<object> UploadUserImage()
        {
            Count = 0;
            if (!Request.Content.IsMimeMultipartContent("form-data"))
            {
                throw new HttpResponseException
                 (Request.CreateResponse(HttpStatusCode.UnsupportedMediaType));
            }
            NamedMultipartFormDataStreamProvider streamProvider = new NamedMultipartFormDataStreamProvider(HttpContext.Current.Server.MapPath("~/Uploads/Users/Images/"));
            await Request.Content.ReadAsMultipartAsync(streamProvider);

            return new
            {
                FileNames = streamProvider.FileData.Select(entry => Path.GetFileName(entry.LocalFileName)),
            };
        }

        private class NamedMultipartFormDataStreamProvider : MultipartFormDataStreamProvider
        {
            public NamedMultipartFormDataStreamProvider(string fileName) : base(fileName)
            {
            }

            public override string GetLocalFileName(System.Net.Http.Headers.HttpContentHeaders headers)
            {
                string fileName = base.GetLocalFileName(headers);
                if (!string.IsNullOrEmpty(headers.ContentDisposition.FileName))
                {
                    fileName = headers.ContentDisposition.FileName;
                }
                if (fileName.StartsWith("\"") && fileName.EndsWith("\""))
                {
                    fileName = fileName.Trim('"');
                }
                if (fileName.Contains(@"/") || fileName.Contains(@"\"))
                {
                    fileName = Path.GetFileName(fileName);
                }
                var ext = fileName.Split('.');
                int len = ext.Length;

                fileName = System.DateTime.Now.ToString("yyyyMMddHHmmssms") + Count + "." + ext[len - 1];

                Count++;
                return fileName;
            }
        }

        #endregion





        //*******************************************OLD IS GOLD*************************************//

        //#region USER

        //// POST api/User/UpdateUser
        //[HttpPost]
        //[Route("UpdateUser")]
        //public string UpdateUser(UserHelper.UpdateUser user)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            entities.USER_UPDATE_USER(user.UserID, user.UserTypeID, user.FirstName, user.LastName, user.Address, user.CompanyName, user.PhoneNumber, user.aspNetUserID, user.PinLocationLongitude, user.PinLocationLatitude, user.TerritoryID, user.UpdatedBy);
        //            return "true";
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/UpdateUser", ex.ToString());
        //        return "false";
        //    }
        //}

        //// POST api/User/DeleteUser
        //[HttpPost]
        //[Route("DeleteUser")]
        //public string DeleteUser(UserHelper.DeleteUser user)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            entities.USER_DELETE_USER(user.UserID, user.aspNetUserID, user.UpdatedBy);
        //            entities.USER_DELETE_USER_IMAGES(null, user.aspNetUserID, user.UpdatedBy);
        //            return "true";
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/DeleteUser", ex.ToString());
        //        return "false";
        //    }
        //}



        //// GET api/User/GetUsersByUserTypeIdAndUserName
        //[AllowAnonymous]
        //[HttpGet]
        //[Route("GetUsersByUserTypeIdAndUserName")]
        //public List<UserHelper.GetUsersAndImages> GetUsersByUserTypeIdAndUserName(int? userTypeID, string searchQuery, int? pageNumber, int? pageSize)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            List<UserHelper.GetUsersAndImages> returnObj = new List<UserHelper.GetUsersAndImages>();
        //            var UserListQR = entities.USER_GET_USERS_BY_USER_TYPE_ID_AND_USER_NAME(userTypeID, searchQuery, pageNumber, pageSize).ToList<USER_GET_USERS_BY_USER_TYPE_ID_AND_USER_NAME_Result>();
        //            if (UserListQR.Count > 0)
        //            {
        //                foreach (var user in UserListQR)
        //                {
        //                    UserHelper.GetUsersAndImages localObj = new UserHelper.GetUsersAndImages();

        //                    localObj.UserID = user.UserID;
        //                    localObj.UserTypeID = user.UserTypeID;
        //                    localObj.AspNetUserID = user.AspNetUserID;
        //                    localObj.FirstName = user.FirstName;
        //                    localObj.LastName = user.LastName;
        //                    localObj.Address = user.Address;
        //                    localObj.CompanyName = user.CompanyName;
        //                    localObj.ContactNumber = user.ContactNumber;
        //                    localObj.AddedDatetime = user.AddedDatetime;
        //                    localObj.Status = user.Status;
        //                    localObj.UserTypeTitle = user.UserTypeTitle;
        //                    localObj.PinLocationLongitude = user.PinLocationLongitude;
        //                    localObj.PinLocationLatitude = user.PinLocationLatitude;
        //                    localObj.TerritoryID = user.TerritoryID;
        //                    localObj.UserMonthlySaleTargetID = user.UserMonthlySaleTargetID;
        //                    localObj.MonthlySaleTarget = user.MonthlySaleTarget;
        //                    localObj.MonthNumber = user.MonthNumber;
        //                    localObj.Year = user.Year;

        //                    var res = entities.Territories.Where(a => a.TerritoryID == localObj.TerritoryID).FirstOrDefault();
        //                    if (res != null)
        //                    {
        //                        localObj.TerritoryName = res.TerritoryName;
        //                    }
        //                    localObj.ImagesList = entities.USER_GET_USER_IMAGES(null, user.AspNetUserID).ToList<USER_GET_USER_IMAGES_Result>();

        //                    returnObj.Add(localObj);
        //                }

        //            }

        //            return returnObj;
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/GetUsersByUserTypeIdAndUserName", ex.ToString());
        //        return null;
        //    }
        //}

        //#endregion

        //#region USER_ATTENDANCE

        //// POST api/User/AddUserAttendance
        //[HttpPost]
        //[Route("AddUserAttendance")]
        //public string AddUserAttendance(UserHelper.UserAttendanceObj userAttendance)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            entities.USER_ADD_USER_ATTENDANCE(userAttendance.UserID, userAttendance.AttendanceLocationLongitude, userAttendance.AttendanceLocationLatitude, userAttendance.AttendanceBy, userAttendance.Attendance);
        //            return "true";
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/AddUserAttendance", ex.ToString());
        //        return "false";
        //    }
        //}

        //// POST api/User/UpdateUserAttendance    //For Delete Pass 'UserAttendanceStatus = 0'
        //[HttpPost]
        //[Route("UpdateUserAttendance")]
        //public string UpdateUserAttendance(UserHelper.UserAttendanceObj userAttendance)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            entities.USER_UPDATE_USER_ATTENDANCE(userAttendance.UserAttendanceID, userAttendance.UserID, userAttendance.AttendanceLocationLongitude, userAttendance.AttendanceLocationLatitude, userAttendance.AttendanceBy, userAttendance.Attendance, userAttendance.UserAttendanceStatus, userAttendance.UserAttendanceUpdatedBy);
        //            return "true";
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/UpdateUserAttendance", ex.ToString());
        //        return "false";
        //    }
        //}
        //// GET api/User/GetUserAttendance
        ////[AllowAnonymous]
        //[HttpGet]
        //[Route("GetUserAttendance")]
        //public List<USER_GET_USER_ATTENDANCE_Result> GetUserAttendance(int? UserID, string AttendanceBy, bool? Attendance, DateTime? UserAttendanceAddedDateTime)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            return entities.USER_GET_USER_ATTENDANCE(UserID, AttendanceBy, Attendance, UserAttendanceAddedDateTime).ToList<USER_GET_USER_ATTENDANCE_Result>();

        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/GetUserAttendance", ex.ToString());
        //        return null;
        //    }
        //}

        //#endregion

        //#region USER_MONTHLY_SALE_TARGETS

        //// POST api/User/AddUserMonthlySaleTarget
        //[HttpPost]
        //[Route("AddUserMonthlySaleTarget")]
        //public string AddUserMonthlySaleTarget(UserHelper.UserMonthlySaleTargetObj userSaleTarget)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            entities.SALE_TARGET_ADD_USER_SALE_TARGET(userSaleTarget.UserID, userSaleTarget.MonthlySaleTarget, userSaleTarget.MonthNumber, userSaleTarget.Year, userSaleTarget.AddedBy);
        //            return "true";
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/AddUserMonthlySaleTarget", ex.ToString());
        //        return "false";
        //    }
        //}

        //// POST api/User/UpdateUserMonthlySaleTarget   //For Delete Pass 'UserAttendanceStatus = 0'
        //[HttpPost]
        //[Route("UpdateUserMonthlySaleTarget")]
        //public string UpdateUserMonthlySaleTarget(UserHelper.UserMonthlySaleTargetObj userSaleTarget)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            entities.SALE_TARGET_UPDATE_USER_SALE_TARGET(userSaleTarget.UserMonthlySaleTargetID, userSaleTarget.UserID, userSaleTarget.MonthlySaleTarget, userSaleTarget.MonthNumber, userSaleTarget.Year, userSaleTarget.SaleTargetStatus, userSaleTarget.UpdatedBy);
        //            return "true";
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/UpdateUserMonthlySaleTarget", ex.ToString());
        //        return "false";
        //    }
        //}
        //// GET api/User/GetUserMonthlySaleTarget
        ////[AllowAnonymous]
        //[HttpGet]
        //[Route("GetUserMonthlySaleTarget")]
        //public List<SALE_TARGET_GET_USER_MONTHLY_SALE_TARGET_Result> GetUserMonthlySaleTarget(int? UserID, double? MonthlySaleTarget, int? MonthNumber, int? Year)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            return entities.SALE_TARGET_GET_USER_MONTHLY_SALE_TARGET(UserID, MonthlySaleTarget, MonthNumber, Year).ToList<SALE_TARGET_GET_USER_MONTHLY_SALE_TARGET_Result>();

        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("UserController" + DateTime.Now.ToString("yyMMdd"), "api/User/GetUserMonthlySaleTarget", ex.ToString());
        //        return null;
        //    }
        //}

        //#endregion


    }
}
