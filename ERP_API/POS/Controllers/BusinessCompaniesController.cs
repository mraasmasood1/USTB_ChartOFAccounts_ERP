using CsvHelper;
using POS.BLL;
using POS.Models;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Http;
namespace POS.Controllers
{
    [Authorize]
    [AllowAnonymous]
    [RoutePrefix("api/BusinessCompanies")]
    public class BusinessCompaniesController : ApiController
    {
        #region BUSINESSES
        
        [HttpPost]
        [Route("AddEditOrDeleteBusinesses")]
        public string AddEditOrDeleteBusinesses(BusinessCompaniesHelper.AddOrEditBusiness obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.BusinessID != null)
                    {
                        entities.UPDATE_BUSINESS(obj.BusinessID, obj.BusinessName, obj.BusinessDescription, obj.BusinessUpdatedBy, obj.BusinessStatus);
                    }
                    else
                    {
                        entities.ADD_BUSINESS(obj.BusinessName, obj.BusinessDescription, obj.BusinessAddedBy);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditOrDeleteBusinesses", ex.ToString());
                return "false";
            }
        }
        
        [HttpGet]
        [Route("GetBusinessesBySearchQueryAndCode")]
        public List<GET_BUSINESSES_BY_SEARCH_QUERY_AND_CODE_Result> GetBusinessesBySearchQueryAndCode(int? BusinessCodeInteger, string SearchQuery, int? Pagenumber = null, int? Pagesize = null)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_BUSINESSES_BY_SEARCH_QUERY_AND_CODE(BusinessCodeInteger, SearchQuery, Pagenumber, Pagesize).ToList<GET_BUSINESSES_BY_SEARCH_QUERY_AND_CODE_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetBusinessesBySearchQueryAndCode", ex.ToString());
                return null;
            }
        }

        #endregion


        #region COMPANIES
        
        [HttpPost]
        [Route("AddEditOrDeleteCompanies")]
        public string AddEditOrDeleteCompanies(BusinessCompaniesHelper.AddOrEditCompany obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    //int yearToday = DateTime.Now.Year;
                    //DateTime StartDateTime = new DateTime(yearToday, (int)obj.FinancialYearStartMonth, (int)obj.FinancialYearStartDay);
                    //DateTime EndDateTime = new DateTime(yearToday, (int)obj.FinancialYearEndMonth, (int)obj.FinancialYearEndDay);

                    if (obj.CompanyID != null)
                    {
                        entities.UPDATE_COMPANY(obj.CompanyID, obj.CompanyName, obj.CompanyDescription, obj.BusinessID, obj.CompanyTypeID, obj.CompanyHomeCurrencyID, obj.CompanyUpdatedBy, obj.CompanyStatus);
                    }
                    else
                    {
                        entities.ADD_COMPANY(obj.CompanyName, obj.CompanyDescription, obj.BusinessID, obj.CompanyTypeID, obj.CompanyHomeCurrencyID, obj.CompanyAddedBy);
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditOrDeleteCompanies", ex.ToString());
                return "false";
            }
        }
        
        [HttpGet]
        [Route("GetCompaniesBySearchQueryAndCode")]
        public List<GET_COMPANIES_BY_SEARCH_QUERY_AND_CODE_Result> GetCompaniesBySearchQueryAndCode(int? BusinessID, string SearchQuery, int? Pagenumber = null, int? Pagesize = null)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_COMPANIES_BY_SEARCH_QUERY_AND_CODE(BusinessID, SearchQuery, Pagenumber, Pagesize).ToList<GET_COMPANIES_BY_SEARCH_QUERY_AND_CODE_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetCompaniesBySearchQueryAndCode", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetFinancialYears")]
        public List<GET_FINANCIAL_YEARS_Result> GetFinancialYears(bool isCurrentYearOnly)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (isCurrentYearOnly == true)
                    {
                        return entities.GET_FINANCIAL_YEARS().Where(a => a.IsCurrentFinancialYear == true).ToList<GET_FINANCIAL_YEARS_Result>();
                    }
                    else
                    {
                        return entities.GET_FINANCIAL_YEARS().ToList<GET_FINANCIAL_YEARS_Result>();
                    }

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetFinancialYears", ex.ToString());
                return null;
            }
        }

        #endregion


        #region SEGMENTS
        
        [HttpPost]
        [Route("AddEditOrDeleteSegments")]
        public string AddEditOrDeleteSegments(BusinessCompaniesHelper.AddOrEditSegment obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {

                    if (obj.SegmentID != null)
                    {
                        entities.UPDATE_SEGMENT(obj.SegmentID, obj.SegmentName, obj.SegmentDescription, obj.CompanyID, obj.SegmentImage, obj.SegmentEmail
                            , obj.SegmentContactPerson, obj.SegmentContactPhone, obj.SegmentFax, obj.SegmentNTN, obj.SegmentCNIC, obj.SegmentyUpdatedBy
                            , obj.SegmentStatus);
                    }
                    else
                    {
                        obj.SegmentID = entities.ADD_SEGMENT(obj.SegmentName, obj.SegmentDescription, obj.CompanyID, obj.SegmentImage, obj.SegmentEmail
                            , obj.SegmentContactPerson, obj.SegmentContactPhone, obj.SegmentFax, obj.SegmentNTN, obj.SegmentCNIC, obj.SegmentAddedBy).ToList<long?>()[0];
                    }

                    if (obj.SegmentContactsList != null && obj.SegmentContactsList.Count > 0)
                    {
                        foreach (var contact in obj.SegmentContactsList)
                        {
                            using (Entities entities2 = new Entities())
                            {
                                if (contact.SegmentContactID != null)
                                {
                                    entities2.UPDATE_SEGMENT_CONTACT(contact.SegmentContactID, contact.SegmentContactPhone, obj.SegmentID, contact.SegmentContactUpdatedBy, contact.SegmentContactStatus);
                                }
                                else
                                {
                                    entities2.ADD_SEGMENT_CONTACT(contact.SegmentContactPhone, obj.SegmentID, contact.SegmentContactAddedBy);
                                }
                            }
                        }
                    }

                    if (obj.SegmentAddressesList != null && obj.SegmentAddressesList.Count > 0)
                    {
                        foreach (var address in obj.SegmentAddressesList)
                        {
                            using (Entities entities3 = new Entities())
                            {
                                if (address.SegmentAddressID != null)
                                {
                                    entities3.UPDATE_SEGMENT_ADDRESS(address.SegmentAddressID, obj.SegmentID, address.SegmentCountryID, address.SegmentStateID, address.SegmentCityID, address.SegmentAreaID, address.SegmentStreetAddress, address.SegmentZipCode, address.SegmentAddressUpdatedBy, address.SegmentAddressStatus);
                                }
                                else
                                {
                                    entities3.ADD_SEGMENT_ADDRESS(obj.SegmentID, address.SegmentCountryID, address.SegmentStateID, address.SegmentCityID, address.SegmentAreaID, address.SegmentStreetAddress, address.SegmentZipCode, address.SegmentAddressAddedBy);
                                }
                            }
                        }
                    }

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditOrDeleteSegments", ex.ToString());
                return "false";
            }
        }
        
        [HttpGet]
        [Route("GetSegmentsBySearchQueryAndCompanyID")]
        public List<BusinessCompaniesHelper.SegmentsBLL> GetSegmentsBySearchQueryAndCompanyID(int? CompanyID, string SearchQuery, int? Pagenumber = null, int? Pagesize = null)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    List<BusinessCompaniesHelper.SegmentsBLL> returnObj = new List<BusinessCompaniesHelper.SegmentsBLL>();
                    var queryResultObjList = entities.GET_SEGMENTS_BY_SEARCH_QUERY_AND_COMPANY_ID(CompanyID, SearchQuery, Pagenumber, Pagesize).ToList<GET_SEGMENTS_BY_SEARCH_QUERY_AND_COMPANY_ID_Result>();
                    if (queryResultObjList != null && queryResultObjList.Count > 0)
                    {
                        foreach (var resObj in queryResultObjList)
                        {
                            BusinessCompaniesHelper.SegmentsBLL loopObj = new BusinessCompaniesHelper.SegmentsBLL();

                            loopObj.SegmentID = resObj.SegmentID;
                            loopObj.SegmentName = resObj.SegmentName;
                            loopObj.SegmentDescription = resObj.SegmentDescription;
                            loopObj.CompanyID = resObj.CompanyID;
                            loopObj.SegmentImage = resObj.SegmentImage;
                            loopObj.SegmentEmail = resObj.SegmentEmail;
                            loopObj.SegmentContactPerson = resObj.SegmentContactPerson;
                            loopObj.SegmentContactPhone = resObj.SegmentContactPhone;
                            loopObj.SegmentFax = resObj.SegmentFax;
                            loopObj.SegmentNTN = resObj.SegmentNTN;
                            loopObj.SegmentCNIC = resObj.SegmentCNIC;
                            loopObj.SegmentCNIC = resObj.SegmentCNIC;
                            loopObj.SegmentAddedBy = resObj.SegmentAddedBy;
                            loopObj.SegmentAddedDatetime = resObj.SegmentAddedDatetime;
                            loopObj.SegmentUpdatedBy = resObj.SegmentUpdatedBy;
                            loopObj.SegmentUpdatedDatetime = resObj.SegmentUpdatedDatetime;
                            loopObj.SegmentStatus = resObj.SegmentStatus;

                            loopObj.SegmentContactsList = entities.GET_SEGMENT_CONTACT_NUMBERS(resObj.SegmentID).ToList<GET_SEGMENT_CONTACT_NUMBERS_Result>();
                            loopObj.SegmentAddressesList = entities.GET_SEGMENT_ADDRESSES(resObj.SegmentID).ToList<GET_SEGMENT_ADDRESSES_Result>();

                            returnObj.Add(loopObj);
                        }
                    }


                    return returnObj;
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetSegmentsBySearchQueryAndCompanyID", ex.ToString());
                return null;
            }
        }

        #endregion


        #region CHART_OF_ACCOUNTS  
        
        [AllowAnonymous]
        [HttpPost]
        [Route("AddChartOfAccountsByExcel")]
        public string AddChartOfAccountsByExcel(BusinessCompaniesHelper.ExcelFileCOA obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    var supplierNames = entities.Helper_Proc_Get_Supplier_Extracted_from_Excel().ToList<string>();
                    if (supplierNames.Count > 0)
                    {
                        foreach (var coa in supplierNames)
                        {
                            using (Entities entities2 = new Entities())
                            {
                                entities2.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(obj.ChartOfAccountsLevelID, null, obj.ChartOfAccountsLevelInteger, "", coa, obj.ChartOfAccountsParentID, 38, false, false, null, null, false, null, "manual from excel passed by aun bhai", null);
                            }
                        }

                    }
                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddChartOfAccountsByExcel", ex.ToString());
                return "false";
            }
        }
        
        [HttpPost]
        [Route("AddEditOrDeleteChartOfAccounts")]
        public string AddEditOrDeleteChartOfAccounts(BusinessCompaniesHelper.AddOrEditChartOfAccounts obj)
        {
            try
            {
                if (obj.ChartOfAccountsID != null)
                {
                    if (obj.ChartOfAccountsStatus == false)
                    {
                        using (Entities entities = new Entities())
                        {
                            entities.DELETE_UNDELTE_CHART_OF_ACCOUNTS(obj.ChartOfAccountsID, obj.ChartOfAccountsStatus);
                        }
                    }
                    else
                    {
                        using (Entities entities = new Entities())
                        {
                            entities.UPDATE_CHART_OF_ACCOUNTS(obj.ChartOfAccountsID, obj.UtilizationCode, obj.ChartOfAccountsTitle, obj.ChartOfAccountsDescription,
                                 obj.ChartOfAccountsIsCredited, obj.ChartOfAccountsIsDepreciated, obj.ChartOfAccountsDepreciationOfID, obj.ChartOfAccountsDepreciationPercentage,
                                 obj.ChartOfAccountsIsMonthlyDepreciation, obj.ChartOfAccountsWillDepreciateIn, obj.ChartOfAccountsUpdatedBy, obj.ChartOfAccountsStatus);
                        }
                    }
                }

                long? MainCOAID = null;

                foreach (var a in obj.ChartOfAccountDetailLsit)
                {
                    using (Entities entities = new Entities())
                    {
                        if (a.IsMain == true)
                        {
                            a.COID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(obj.ChartOfAccountsLevelID, obj.UtilizationCode, obj.ChartOfAccountsLevelInteger, obj.ChartOfAccountsDescription
                            , a.ChartOfAccountsTitle, a.ChartOfAccountsParentID, obj.ChartOfAccountsBusinessID, obj.ChartOfAccountsIsCredited
                            , obj.ChartOfAccountsIsDepreciated, obj.ChartOfAccountsDepreciationOfID, obj.ChartOfAccountsDepreciationPercentage
                            , obj.ChartOfAccountsIsMonthlyDepreciation, obj.ChartOfAccountsWillDepreciateIn, obj.ChartOfAccountsAddedBy, null).ToList<long?>()[0];

                            MainCOAID = a.COID;
                        }
                        else
                        {
                            if (a.IsAccumulatedDepreciation == true)
                            {
                                obj.ChartOfAccountsDepreciationOfID = MainCOAID;
                            }

                            a.COID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(obj.ChartOfAccountsLevelID, obj.UtilizationCode, obj.ChartOfAccountsLevelInteger, obj.ChartOfAccountsDescription
                            , a.ChartOfAccountsTitle, a.ChartOfAccountsParentID, obj.ChartOfAccountsBusinessID, obj.ChartOfAccountsIsCredited
                            , obj.ChartOfAccountsIsDepreciated, obj.ChartOfAccountsDepreciationOfID, obj.ChartOfAccountsDepreciationPercentage
                            , obj.ChartOfAccountsIsMonthlyDepreciation, obj.ChartOfAccountsWillDepreciateIn, obj.ChartOfAccountsAddedBy, MainCOAID).ToList<long?>()[0];

                            obj.ChartOfAccountsDepreciationOfID = null;
                        }
                    }

                    if (a.COID == 0) //Redundant ChartOfAccountsTitle
                    {
                        return "false";
                    }
                }

                if (obj.DebitAmount != null && obj.CreditAmount != null && DateTime.Now <= new DateTime(2022, 6, 30))
                {
                    long? TransactionID = 0;
                    using (Entities entities = new Entities())
                    {
                        var resQuery = entities.GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER(1, new DateTime(2021, 6, 30)).ToList<GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER_Result>();

                        TransactionID = entities.ADD_TRANSACTION("Opening Balance Entry On New Level 5 Chart Of Account", null, 1, 1, new DateTime(2021, 6, 30), true, null, "", resQuery[0].TransactionNumber, 
                                                            resQuery[0].VoucherNumber, resQuery[0].VoucherNumberInteger, null, 2, new DateTime(2021, 6, 30), "", 4, null, null, null, null, null,
                                                            null, 1, DateTime.Now, null, 1, DateTime.Now, null, 1, DateTime.Now, null, 1, DateTime.Now, 1).ToList<long?>()[0];

                        entities.ADD_TRANSACTION_DETAILS(1, obj.ChartOfAccountDetailLsit.First(a => a.IsMain == true).ChartOfAccountsParentID, TransactionID, null, "", obj.DebitAmount, obj.CreditAmount, obj.ChartOfAccountDetailLsit.First(a => a.IsMain == true).COID, "", 0, 0, true);

                    }
                }

                return "true";
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditOrDeleteChartOfAccounts", ex.ToString());
                return "false";
            }
        }

        //DepreciationChartOFAccountID   DepreciationChartOFAccountTitle

        // Post api/BusinessCompanies/GetChartOfAccountsAndLevels
        [HttpPost]
        [Route("GetChartOfAccountsAndLevels")]
        public List<GET_CHART_OF_ACCOUNTS_AND_LEVELS_Result> GetChartOfAccountsAndLevels(BusinessCompaniesHelper.GetChartOfAccounts obj)

        {
            try
            {
                using (Entities entities = new Entities())
                {
                    var abc = entities.GET_CHART_OF_ACCOUNTS_AND_LEVELS(obj.ChartOfAccountsID, obj.ChartOfAccountsCodeInteger, obj.ChartOfAccountsParentID, obj.ChartOfAccountsLevelInteger, obj.ChartOfAccountsBusinessID, obj.ChartOfAccountsIsCredited, obj.ChartOfAccountsIsDepreciated, obj.ChartOfAccountsDepreciationOfID, obj.ChartOfAccountsDepreciationPercentage, obj.ChartOfAccountsIsMonthlyDepreciation, obj.SearchQuery, obj.Pagenumber, obj.Pagesize).ToList<GET_CHART_OF_ACCOUNTS_AND_LEVELS_Result>();
                    return abc;
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetChartOfAccountsAndLevels", ex.ToString());
                return null;
            }
        }
        
        [HttpPost]
        [Route("AddEditOpeningBlnc")]
        public string AddEditOpeningBlnc(BusinessCompaniesHelper.AddChartOfAccountsOpeningBalance obj)
        {
            try
            {
                if (obj.DebitAmount != null && obj.CreditAmount != null && DateTime.Now <= new DateTime(2022, 6, 30))
                {
                    long? TransactionID = 0;
                    using (Entities entities = new Entities())
                    {
                        if (obj.IsOpenBlncAdded != true)
                        {
                            var resQuery = entities.GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER(1, new DateTime(2021, 6, 30)).ToList<GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER_Result>();

                            TransactionID = entities.ADD_TRANSACTION("Opening Balance Entry On New Level 5 Chart Of Account", null, 1, 1, new DateTime(2021, 6, 30), true, null, "", 
                                                            resQuery[0].TransactionNumber, resQuery[0].VoucherNumber, resQuery[0].VoucherNumberInteger, null, 2, new DateTime(2021, 6, 30), "", 
                                                            4, null, null, null, null, null, null, 1, DateTime.Now, null, 1, DateTime.Now, null, 1, DateTime.Now, null, 1, DateTime.Now, 1).ToList<long?>()[0];
                        }
                    }
                    using (Entities ent = new Entities())
                    {
                        if (obj.IsOpenBlncAdded != true)
                        {
                            ent.ADD_TRANSACTION_DETAILS(1, obj.ChartOfAccountsParentID, TransactionID, null, "", obj.DebitAmount, obj.CreditAmount, obj.ChartOfAccountsID, "", 0, 0, true);
                        }
                        else
                        {
                            ent.UPDATE_TRANSACTION_DETAILS_FOR_OPEN_BLNC(obj.DebitAmount, obj.CreditAmount, obj.ChartOfAccountsID);
                        }

                    }

                }

                return "true";
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddChartOfAccountsOpeningBalance", ex.ToString());
                return "false";
            }
        }

        #endregion


        #region REPORTS_REGION
        
        [HttpGet]
        [Route("GetFixedAssetsScheduleReport")]
        public List<GET_FIXED_ASSETS_SCHEDULE_REPORT_Result> GetFixedAssetsScheduleReport(int CompanyID, int FinancialYearID)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_FIXED_ASSETS_SCHEDULE_REPORT(CompanyID, FinancialYearID).ToList<GET_FIXED_ASSETS_SCHEDULE_REPORT_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetFixedAssetsScheduleReport", ex.ToString());
                return null;
            }
        }

        //[HttpGet]
        //[Route("GetTrialBalanceReport")]
        //public List<GET_TRIAL_BALANCE_REPORT_Result> GetTrialBalanceReport(DateTime? StartDate, DateTime? EndDate, string SearchQuery, string CompanyID, int? Pagenumber = null, int? Pagesize = null)
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            return entities.GET_TRIAL_BALANCE_REPORT(StartDate, EndDate, SearchQuery, CompanyID, Pagenumber, Pagesize).ToList<GET_TRIAL_BALANCE_REPORT_Result>();
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTrialBalanceReport", ex.ToString());
        //        return null;
        //    }
        //}

        [HttpGet]
        [Route("GetTrialBalanceReport")]
        public BusinessCompaniesHelper.TrialBalanceReport GetTrialBalanceReport(DateTime? StartDate, DateTime? EndDate, string SearchQuery, string CompanyID, int? Pagenumber = null, int? Pagesize = null)
        {
            try
            {
                Entities _entities = new Entities();

                BusinessCompaniesHelper.TrialBalanceReport ds = new BusinessCompaniesHelper.TrialBalanceReport();

                var allData = _entities.GET_TRIAL_BALANCE_REPORT(StartDate, EndDate, SearchQuery, CompanyID, Pagenumber, Pagesize).ToList<GET_TRIAL_BALANCE_REPORT_Result>();

                BusinessCompaniesHelper.UniqueCompanies ex;

                var uniqueCompanyIDs = allData.Select(a => a.CompanyID).Distinct().ToList().OrderBy(i => i);

                ds.UniqueCompanyList = new List<BusinessCompaniesHelper.UniqueCompanies>();

                foreach (var e in uniqueCompanyIDs)
                {
                    ex = new BusinessCompaniesHelper.UniqueCompanies();

                    ex.CompanyID = e;
                    ex.CompanyName = allData.First(a => a.CompanyID == e).CompanyName;

                    ds.UniqueCompanyList.Add(ex);
                }

                var uniqueCOAIDs = allData.Select(a => a.ChartOfAccountsID).Distinct().ToList().OrderBy(i => i);

                ds.UniqueCOAList = new List<BusinessCompaniesHelper.UniqueCOA>();

                BusinessCompaniesHelper.UniqueCOA tt;

                foreach (var t in uniqueCOAIDs)
                {
                    var res = allData.Where(a => a.ChartOfAccountsID == t).ToList();

                    tt = new BusinessCompaniesHelper.UniqueCOA();

                    tt.ChartOfAccountsCode = res[0].ChartOfAccountsCode;
                    tt.ChartOfAccountsTitle = res[0].ChartOfAccountsTitle;
                    tt.ParentChartOfAccountsTitle = res[0].ParentChartOfAccountsTitle;
                    tt.UtilizationCode = res[0].UtilizationCode;
                    tt.ChartOfAccountWithParentCode = res[0].ChartOfAccountWithParentCode;
                    tt.ChartOfAccountsLevelID = res[0].ChartOfAccountsLevelID;
                    tt.ChartOfAccountsLevelInteger = res[0].ChartOfAccountsLevelInteger;
                    tt.ChartOfAccountsLevelTitle = res[0].ChartOfAccountsLevelTitle;
                    tt.GroupingID = res[0].GroupingID;


                    tt.CompanyWiseTrialBalanceDataList = new List<BusinessCompaniesHelper.CompanyWiseTrialBalanceData>();

                    BusinessCompaniesHelper.CompanyWiseTrialBalanceData d;

                    foreach (var p in ds.UniqueCompanyList)
                    {
                        d = new BusinessCompaniesHelper.CompanyWiseTrialBalanceData();

                        var data = res.Where(a => a.CompanyID == p.CompanyID && a.ChartOfAccountsID == t).ToList();

                        d.CompanyID = p.CompanyID;
                        d.CompanyName = p.CompanyName;

                        if (data.Count > 0)
                        {
                            d.OpeningBalance = data.Sum(a => a.OpeningBalance);
                            d.DebitAmount = data.Sum(a => a.DebitAmount);
                            d.CreditAmount = data.Sum(a => a.CreditAmount);
                        }
                        else
                        {
                            d.CreditAmount = 0;
                            d.DebitAmount = 0;
                            d.OpeningBalance = 0;
                        }

                        tt.CompanyWiseTrialBalanceDataList.Add(d);
                    }

                    ds.UniqueCOAList.Add(tt);
                }

                return ds;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTrialBalanceReport", ex.ToString());
                var err = ex.ToString();
                return null;
            }
        }

        [HttpGet]
        [Route("GetBalanceSheetAndIncomeExpenditureReport")]
        public List<GET_BALANCE_SHEET_AND_INCOME_EXPENDITURE_REPORT_Result> GetBalanceSheetAndIncomeExpenditureReport(int ChartOfAccountID, string FinancialYearID)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_BALANCE_SHEET_AND_INCOME_EXPENDITURE_REPORT(ChartOfAccountID, FinancialYearID).ToList<GET_BALANCE_SHEET_AND_INCOME_EXPENDITURE_REPORT_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetBalanceSheetAndIncomeExpenditureReport", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetOperatingFixedAssetDepreciationReport")]
        public List<BusinessCompaniesHelper.OperatingFixedAssetCalculationReport> GetOperatingFixedAssetDepreciationReport(DateTime StartDate, DateTime EndDate)
        {
            try
            {
                List<BusinessCompaniesHelper.OperatingFixedAssetCalculationReport> FinalResult = new List<BusinessCompaniesHelper.OperatingFixedAssetCalculationReport>();

                using (Entities entities = new Entities())
                {
                    var allData = entities.GET_OPERATING_FIXED_ASSETS_DEPRECIATION_FOR_CALCULATION(null, null, null).ToList<GET_OPERATING_FIXED_ASSETS_DEPRECIATION_FOR_CALCULATION_Result>();

                    allData = allData.Distinct().ToList(); //To remove redundant transaction details

                    BusinessCompaniesHelper.OperatingFixedAssetCalculationReport Lvl4;

                    var uniqueLevel4COAID = allData.Select(a => a.ChartOfAccountsLevel4ID).Distinct().ToList();

                    foreach (var a in uniqueLevel4COAID)
                    {
                        var res = allData.Where(b => b.ChartOfAccountsLevel4ID == a).ToList();

                        Lvl4 = new BusinessCompaniesHelper.OperatingFixedAssetCalculationReport();

                        Lvl4.ChartOfAccountsLevel4ID = res[0].ChartOfAccountsLevel4ID;
                        Lvl4.ChartOfAccountsLevel4Title = res[0].ChartOfAccountsLevel4Title;
                        Lvl4.DepreciationPercentage = res[0].DepreciationPercentage;
                        Lvl4.IsMonthlyDepreciation = res[0].IsMonthlyDepreciation;
                        Lvl4.WillDepreciateIn = res[0].WillDepreciateIn;
                        Lvl4.TotalDepreciationAmount = 0;

                        Lvl4.Level5COAList = new List<BusinessCompaniesHelper.OperatingFixedAssetCalculationDetails>();

                        BusinessCompaniesHelper.OperatingFixedAssetCalculationDetails Lvl5;

                        var uniqueLevel5COAID = res.Select(b => b.ChartOfAccountsID).Distinct().ToList();

                        foreach (var b in uniqueLevel5COAID)
                        {
                            var data = res.Where(c => c.ChartOfAccountsID == b && c.VoucherDate < DateTime.Now).ToList();

                            Lvl5 = new BusinessCompaniesHelper.OperatingFixedAssetCalculationDetails();

                            Lvl5.ChartOfAccountsID = data[0].ChartOfAccountsID;
                            Lvl5.ChartOfAccountsParentID = data[0].ChartOfAccountsParentID;
                            Lvl5.ChartOfAccountsCode = data[0].ChartOfAccountsCode;
                            Lvl5.ChartOfAccountsDescription = data[0].ChartOfAccountsDescription;
                            Lvl5.ChartOfAccountsTitle = data[0].ChartOfAccountsTitle;
                            Lvl5.DepreciationAmount = 0;

                            //Calculating Declining Depreciation     Formula = (2*Balance)/Working Years

                            double? NoOfWorkingYears = 100 / Lvl4.DepreciationPercentage;

                            foreach (var c in data) //data = List Of TransactionDetails
                            {
                                //Calculating Per Day Depreciation
                                var PerDayDep = ((2 * c.DebitAmount) / NoOfWorkingYears) / 365;

                                var TransDep = PerDayDep;

                                var RemainingBalance = c.DebitAmount - PerDayDep;

                                for (DateTime i = StartDate.AddDays(1); i <= EndDate; i = i.AddDays(1))
                                {
                                    TransDep += ((2 * (RemainingBalance)) / NoOfWorkingYears) / 365;

                                    RemainingBalance -= PerDayDep;
                                }

                                Lvl5.DepreciationAmount += TransDep;
                            }

                            Lvl4.TotalDepreciationAmount += Lvl5.DepreciationAmount;

                            Lvl4.Level5COAList.Add(Lvl5);
                        }

                        FinalResult.Add(Lvl4);
                    }
                }

                return FinalResult;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetOperatingFixedAssetDepreciationReport", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetGeneralLedgerReport")]
        public List<GET_GENERAL_LEDGER_REPORT_Result> GetGeneralLedgerReport(DateTime? StartDate, DateTime? EndDate, string SearchQuery, int? Pagenumber, int? Pagesize, int? DateType = 1) //1=VoucherDate
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_GENERAL_LEDGER_REPORT(SearchQuery, Pagenumber, Pagesize, StartDate, EndDate, DateType).ToList<GET_GENERAL_LEDGER_REPORT_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetGeneralLedgerReport", ex.ToString());
                return null;
            }
        }

        #endregion


        #region TRANSACTIONS
        
        [HttpPost]
        [Route("AddEditOrDeleteTransactions")]
        public long? AddEditOrDeleteTransactions(BusinessCompaniesHelper.AddOrEditTransactions obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    if (obj.TransactionID != null)
                    {
                        entities.UPDATE_TRANSACTION(obj.TransactionID, obj.TransactionNarration, obj.TransactionTypeID, obj.VoucherTypeID, obj.SegmentID, obj.VoucherDate, obj.IsCapital,
                                            obj.SubCostCenterID, obj.TransactionUpdatedBy, obj.TransactionNumber, obj.VoucherNumber, obj.VoucherNumberInteger, obj.TransactionStatus,
                                            obj.ChequeNumber, obj.DebitCreditRemarks, obj.CompanyID, obj.ChequePayeeTitle, obj.ChequeBookDetailID, 
                                            obj.ChequeCOAID, obj.ChequeAmount, obj.ChequeAmountInWords);
                    }
                    else
                    {
                        //ApprovalTypeID : 1.Approved,2.Rejected,3.Pending
                        if (obj.UserTypeID == 1) // Preparer
                        {
                            obj.PreparerUserID = obj.TransactionAddedBy;
                            obj.PreparerApprovalTypeID = 1;
                            obj.PreparerApprovalDateTime = DateTime.Now;

                            obj.ReviewerUserID = null;
                            obj.ReviewerApprovalTypeID = 3;
                            obj.ReviewerApprovalDateTime = null;

                            obj.ApproverUserID = null;
                            obj.ApproverApprovalTypeID = 3;
                            obj.ApproverApprovalDateTime = null;

                            obj.AuditUserID = null;
                            obj.AuditApprovalTypeID = 3;
                            obj.AuditApprovalDateTime = null;

                            obj.TransactionApprovalTypeID = 3; //Pending for posting
                        }
                        else if (obj.UserTypeID == 2) //Reviewer
                        {
                            obj.PreparerUserID = null;
                            obj.PreparerApprovalTypeID = 1;
                            obj.PreparerApprovalDateTime = DateTime.Now;

                            obj.ReviewerUserID = obj.TransactionAddedBy;
                            obj.ReviewerApprovalTypeID = 1;
                            obj.ReviewerApprovalDateTime = DateTime.Now;

                            obj.ApproverUserID = null;
                            obj.ApproverApprovalTypeID = 3;
                            obj.ApproverApprovalDateTime = null;

                            obj.AuditUserID = null;
                            obj.AuditApprovalTypeID = 3;
                            obj.AuditApprovalDateTime = null;

                            obj.TransactionApprovalTypeID = 1; //Approved for posting
                        }
                        else if (obj.UserTypeID == 3) //Approver
                        {
                            obj.PreparerUserID = null;
                            obj.PreparerApprovalTypeID = 1;
                            obj.PreparerApprovalDateTime = DateTime.Now;

                            obj.ReviewerUserID = null;
                            obj.ReviewerApprovalTypeID = 1;
                            obj.ReviewerApprovalDateTime = DateTime.Now;

                            obj.ApproverUserID = obj.TransactionAddedBy;
                            obj.ApproverApprovalTypeID = 1;
                            obj.ApproverApprovalDateTime = DateTime.Now;

                            obj.AuditUserID = null;
                            obj.AuditApprovalTypeID = 3;
                            obj.AuditApprovalDateTime = null;

                            obj.TransactionApprovalTypeID = 1; //Approved for posting
                        }
                        else //Auditor or Masters with UserTypeID 4 or others
                        {
                            obj.PreparerUserID = null;
                            obj.PreparerApprovalTypeID = 1;
                            obj.PreparerApprovalDateTime = DateTime.Now;

                            obj.ReviewerUserID = null;
                            obj.ReviewerApprovalTypeID = 1;
                            obj.ReviewerApprovalDateTime = DateTime.Now;

                            obj.ApproverUserID = null;
                            obj.ApproverApprovalTypeID = 1;
                            obj.ApproverApprovalDateTime = DateTime.Now;

                            obj.AuditUserID = obj.TransactionAddedBy;
                            obj.AuditApprovalTypeID = 1;
                            obj.AuditApprovalDateTime = DateTime.Now;

                            obj.TransactionApprovalTypeID = 1; //Approved for posting
                        }

                        obj.TransactionID = entities.ADD_TRANSACTION(obj.TransactionNarration, obj.TransactionTypeID, obj.VoucherTypeID, obj.SegmentID,
                            obj.VoucherDate, obj.IsCapital, obj.SubCostCenterID, obj.TransactionAddedBy, obj.TransactionNumber, obj.VoucherNumber,
                            obj.VoucherNumberInteger, obj.ChequeNumber, obj.FinancialYearID, DateTime.Now, obj.DebitCreditRemarks, obj.CompanyID,
                            obj.ChequePayeeTitle, obj.ChequeBookDetailID, obj.ChequeCOAID, obj.ChequeAmount, obj.ChequeAmountInWords, 
                            obj.PreparerUserID, obj.PreparerApprovalTypeID, obj.PreparerApprovalDateTime, obj.ReviewerUserID, obj.ReviewerApprovalTypeID,
                            obj.ReviewerApprovalDateTime, obj.ApproverUserID, obj.ApproverApprovalTypeID, obj.ApproverApprovalDateTime, obj.AuditUserID, 
                            obj.AuditApprovalTypeID, obj.AuditApprovalDateTime, obj.TransactionApprovalTypeID).ToList<long?>()[0];
                    }
                }

                // Updating Cheque Info
                using (Entities entities = new Entities())
                {
                    entities.MARK_CHEQUE_AS_USED_AND_UNUSED_ON_TRANSACTION_EDIT(obj.ChequeBookDetailID, obj.ChequePayeeTitle, obj.ChequeAmount, obj.ChequeAmountInWords, obj.VoucherDate, obj.OldChequeBookDetailID, obj.OldChequeCOAID);
                }

                var res = obj.TransactionDetailsList;
                if (res != null && res.Count > 0)
                {
                    for (int i = 0; i < res.Count; i++)
                    {
                        obj.SubCostCenterID = obj.SubCostCenterID ?? res[i].SubCostCenterID;
                        if (res[i].TransactionDetailID != null)
                        {
                            using (Entities entities = new Entities())
                            {
                                entities.UPDATE_TRANSACTION_DETAILS(res[i].TransactionDetailID, res[i].ChartOfAccountsParentID, obj.SubCostCenterID, res[i].TransactionDetailNarration, res[i].DebitAmount, res[i].CreditAmount, res[i].ChartOfAccountsID, res[i].TransactionDetailUpdatedBy, res[i].TransactionDetailStatus);
                            }
                        }
                        else
                        {
                            using (Entities entities = new Entities())
                            {
                                entities.ADD_TRANSACTION_DETAILS(i, res[i].ChartOfAccountsParentID, obj.TransactionID, obj.SubCostCenterID, res[i].TransactionDetailNarration, res[i].DebitAmount, res[i].CreditAmount, res[i].ChartOfAccountsID, obj.TransactionAddedBy, res[i].ParentEntryNumber, res[i].EntryNumber, false);
                            }
                        }
                    }
                }

                if (obj.SupportingDocuments != null && obj.SupportingDocuments.Count > 0)
                {
                    using (Entities ent = new Entities())
                    {
                        foreach (var a in obj.SupportingDocuments)
                        {
                            ent.ADD_OR_UPDATE_TRANSACTION_DOCUMENT(a.TransactionDocumentID, obj.TransactionID, a.DocumentTitle, a.DocumentFileName, a.Status);
                        }
                    }
                }

                return obj.TransactionID;

            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditOrDeleteTransactions", ex.ToString());
                return null;
            }
        }
        
        [HttpPost]
        [Route("UpdateTransactionDetails")]
        public string UpdateTransactionDetails(BusinessCompaniesHelper.AddOrEditTransactionDetails obj)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    entities.UPDATE_TRANSACTION_DETAILS(obj.TransactionDetailID, obj.ChartOfAccountsParentID, obj.SubCostCenterID, obj.TransactionDetailNarration, obj.DebitAmount, obj.CreditAmount, obj.ChartOfAccountsID, obj.TransactionDetailUpdatedBy, obj.TransactionDetailStatus);

                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/UpdateTransactionDetails", ex.ToString());
                return "false";
            }
        }
        
        [HttpPost]
        [Route("AddOrUpdateTransactionDocument")]
        public string AddOrUpdateTransactionDocument(BusinessCompaniesHelper.TransactionDocumentsList obj)
        {
            try
            {
                foreach (var a in obj.SupportingDocuments)
                {
                    using (Entities entities = new Entities())
                    {
                        entities.ADD_OR_UPDATE_TRANSACTION_DOCUMENT(a.TransactionDocumentID, a.TransactionID, a.DocumentTitle, a.DocumentFileName, a.Status);
                    }
                }

                return "true";
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddOrUpdateTransactionDocument", ex.ToString());
                return "false";
            }
        }

        [HttpGet]
        [Route("GetTransactionAllInformationByTransactionID")]
        public BusinessCompaniesHelper.TransactionAllData GetTransactionAllInformationByTransactionID(int TransactionID)
        {
            try
            {
                BusinessCompaniesHelper.TransactionAllData result = new BusinessCompaniesHelper.TransactionAllData();

                using (Entities entities = new Entities())
                {
                    result.TransactionObj = entities.GET_TRANSACTION_DATA_BY_TRANSACTION_ID(TransactionID).ToList<GET_TRANSACTION_DATA_BY_TRANSACTION_ID_Result>()[0];
                }

                result.TransactionDetailList = new List<GET_TRANSACTIONS_DETAILS_Result>();

                using (Entities entities = new Entities())
                {
                    result.TransactionDetailList = entities.GET_TRANSACTIONS_DETAILS(TransactionID, null, null, 1, 1000, null, null, 1).ToList<GET_TRANSACTIONS_DETAILS_Result>();
                }

                return result;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTransactionAllInformationByTransactionID", ex.ToString());
                return null;
            }
        }

        [HttpGet]
        [Route("GetAvailableTransactionNumberAndVoucherNumber")]
        public GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER_Result GetAvailableTransactionNumberAndVoucherNumber(int? VoucherTypeID, DateTime? VoucherDate)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    var resQuery = entities.GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER(VoucherTypeID, VoucherDate).ToList<GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER_Result>();
                    if (resQuery.Count > 0)
                    {
                        return resQuery[0];
                    }
                    else
                    {
                        return new GET_AVAILABLE_TRANSACTION_NUMBER_AND_VOUCHER_NUMBER_Result();
                    }
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetAvailableTransactionNumberAndVoucherNumber", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetTransactions")]
        public List<GET_TRANSACTIONS_Result> GetTransactions(int? TransactionTypeID, int? VoucherTypeID, int? BusinessID, long? CompanyID, long? SegmentID, DateTime? VoucherDate, string SearchQuery, int FinancialYearID, int? TransactionApprovalTypeID, int? Pagenumber = null, int? Pagesize = null)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_TRANSACTIONS(TransactionTypeID, VoucherTypeID, BusinessID, CompanyID, SegmentID, VoucherDate, SearchQuery, Pagenumber, Pagesize, FinancialYearID, TransactionApprovalTypeID).ToList<GET_TRANSACTIONS_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTransactions", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetSupportingDocumentsByTransactionID")]
        public List<GET_TRANSACTION_DOCUMENTS_BY_TRANSACTION_ID_Result> GetSupportingDocumentsByTransactionID(long TransactionID)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_TRANSACTION_DOCUMENTS_BY_TRANSACTION_ID(TransactionID).ToList<GET_TRANSACTION_DOCUMENTS_BY_TRANSACTION_ID_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetSupportingDocumentsByTransactionID", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetTransactionDetails")]
        public BusinessCompaniesHelper.GetTransactionDetailsObj GetTransactionDetails(int? TransactionID, int? ChartOfAccountsID, string SearchQuery, int? Pagenumber = null, int? Pagesize = null, DateTime? StartDate = null, DateTime? EndDate = null, int? DateType = 1) //1=VoucherDate
        {
            try
            {
                BusinessCompaniesHelper.GetTransactionDetailsObj result = new BusinessCompaniesHelper.GetTransactionDetailsObj();

                using (Entities entities = new Entities())
                {
                    result.TransactionDetailsList = new List<GET_TRANSACTIONS_DETAILS_Result>();

                    result.TransactionDetailsList = entities.GET_TRANSACTIONS_DETAILS(TransactionID, ChartOfAccountsID, SearchQuery, Pagenumber, Pagesize, StartDate, EndDate, DateType).ToList<GET_TRANSACTIONS_DETAILS_Result>();

                    result.OpeningBalance = entities.GET_OPENING_BALANCE_FROM_TRANSACTIONS_DETAILS(ChartOfAccountsID, StartDate, DateType).ToList<double?>()[0];

                    return result;
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTransactionDetails", ex.ToString());
                return null;
            }
        }

        [HttpGet]
        [Route("AddEditUOC")]
        public bool AddEditUOC(int coid, string UOC)
        {
            try
            {

                using (Entities entities = new Entities())
                {

                    entities.ADD_EDIT_UOC(UOC, coid);
                    return true;
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTransactionDetails", ex.ToString());
                return false;
            }
        }
        
        [HttpGet]
        [Route("GetVoucherRemarks")]
        public List<string> GetVoucherRemarks(string SearchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_VOUCHER_REMARKS(SearchQuery).ToList<string>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetVoucherRemarks", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetVoucherDebitCreditRemarks")]
        public List<string> GetVoucherDebitCreditRemarks(string SearchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_VOUCHER_DEBIT_CREDIT_REMARKS(SearchQuery).ToList<string>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetVoucherRemarks", ex.ToString());
                return null;
            }
        }

        #endregion


        #region CHEQUE_BOOKS

        [HttpGet]
        [Route("AddOrDeleteChequeBook")]
        public bool AddOrDeleteChequeBook(long? ChequeBookID, long? ChartOfAccountID, string Description, long FirstChequeNumber, long LastChequeNumber, bool IsActive, bool Status)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    ChequeBookID = entities.ADD_OR_UPDATE_CHEQUE_BOOK(ChequeBookID, ChartOfAccountID, Description, FirstChequeNumber, LastChequeNumber, IsActive, Status).ToList<long?>()[0];
                }

                if (ChequeBookID != null && Status == true)
                {
                    if (FirstChequeNumber <= LastChequeNumber)
                    {
                        for (long i = FirstChequeNumber; i <= LastChequeNumber; i++)
                        {
                            using (Entities entities = new Entities())
                            {
                                entities.ADD_OR_UPDATE_CHEQUE_BOOK_DETAIL(null, ChequeBookID, i, null, null, null, null, false, true);
                            }
                        }
                    }
                }
                
                return true;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddOrDeleteChequeBook", ex.ToString());
                return false;
            }
        }

        [HttpGet]
        [Route("GetChequeBooks")]
        public List<GET_CHEQUE_BOOKS_Result> GetChequeBooks(long? ChartOfAccountID, long? ChequeBookID, bool? IsActive)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CHEQUE_BOOKS(ChequeBookID, ChartOfAccountID, IsActive).ToList<GET_CHEQUE_BOOKS_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetChequeBooks", ex.ToString());
                return null;
            }
        }

        [HttpGet]
        [Route("GetChequeDetails")]
        public List<GET_CHEQUE_DETAILS_BY_CHEQUE_NUMBER_Result> GetChequeDetails(long? ChartOfAccountID, long? ChequeNumber, long? ChequeBookID)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CHEQUE_DETAILS_BY_CHEQUE_NUMBER(ChartOfAccountID, ChequeNumber, ChequeBookID).ToList<GET_CHEQUE_DETAILS_BY_CHEQUE_NUMBER_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetChequeDetails", ex.ToString());
                return null;
            }
        }

        #endregion


        #region USER_APPROVAL

        [HttpGet]
        [Route("GetTransactionsForApprovals")]
        public List<GET_TRANSACTIONS_Result> GetTransactionsForApprovals(int UserTypeID, int ApprovalTypeID, int? Pagenumber = null, int? Pagesize = null)
        {
            //ApprovalTypeID : 1.Approved,2.Rejected,3.Pending
            try
            {
                using (Entities entities = new Entities()) 
                {
                    if(UserTypeID == 2) //Reviewer
                    {
                        return entities.GET_TRANSACTIONS(null, null, null, null, null, null, null, Pagenumber, Pagesize, null, null).Where(a=>a.ReviewerApprovalTypeID == ApprovalTypeID && a.PreparerApprovalTypeID == 1).ToList<GET_TRANSACTIONS_Result>();
                    }
                    else if (UserTypeID == 3) //Approver
                    {
                        return entities.GET_TRANSACTIONS(null, null, null, null, null, null, null, Pagenumber, Pagesize, null, null).Where(a => a.ApproverApprovalTypeID == ApprovalTypeID && a.ReviewerApprovalTypeID == 1).ToList<GET_TRANSACTIONS_Result>();
                    }
                    else if (UserTypeID == 4) //Auditor
                    {
                        return entities.GET_TRANSACTIONS(null, null, null, null, null, null, null, Pagenumber, Pagesize, null, null).Where(a => a.AuditApprovalTypeID == ApprovalTypeID && a.ApproverApprovalTypeID == 1).ToList<GET_TRANSACTIONS_Result>();
                    }
                    else //All
                    {
                        return entities.GET_TRANSACTIONS(null, null, null, null, null, null, null, Pagenumber, Pagesize, null, null).ToList<GET_TRANSACTIONS_Result>();
                    }

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetTransactionsForApprovals", ex.ToString());
                return null;
            }
        }
        
        [HttpPost]
        [Route("MarkTransactionApprovalByUserTypeID")]
        public string MarkTransactionApprovalByUserTypeID(BusinessCompaniesHelper.ApprovalObjForTransaction obj)
        {
            try
            {
                foreach(var o in obj.ApprovalsList)
                {
                    using (Entities entities = new Entities())
                    {
                        entities.MARK_TRANSACTION_APPROVAL_BY_USER_TYPE_ID(o.TransactionID, o.UserTypeID, o.ApprovalTypeID, o.AspNetUserID);
                    }
                }

                return "true";
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/MarkTransactionApprovalByUserTypeID", ex.ToString());
                return "false";
            }
        }

        #endregion


        #region BUDGETS
        
        [HttpPost]
        [Route("AddEditOrDeleteChartOfAccountsBudget")]
        public string AddEditOrDeleteChartOfAccountsBudget(BusinessCompaniesHelper.AddOrEditChartOfAccountsBudget BudgetObj)
        {
            try
            {
                if (BudgetObj.BudgetsList != null && BudgetObj.BudgetsList.Count > 0)
                {
                    foreach (var obj in BudgetObj.BudgetsList)
                    {
                        using (Entities entities = new Entities())
                        {
                            if (obj.ChartOfAccountsBudgetID != null)
                            {
                                entities.UPDATE_CHART_OF_ACCOUNTS_BUDGET(obj.ChartOfAccountsBudgetID, obj.Budget, BudgetObj.FinancialYearID, BudgetObj.BudgetTypeID, obj.ChartOfAccountsID, obj.ChartOfAccountsTitle
                                    , obj.ChartOfAccountsCode, obj.ChartOfAccountWithParentCode, BudgetObj.CompanyID, BudgetObj.SegmentID, BudgetObj.BudgetUpdatedBy, obj.BudgetStatus, obj.ChartOfAccountsLevelInteger
                                    , obj.BudgetCode, obj.BudgetDescription);
                            }
                            else
                            {
                                entities.ADD_CHART_OF_ACCOUNTS_BUDGET(obj.Budget, BudgetObj.FinancialYearID, BudgetObj.BudgetTypeID, obj.ChartOfAccountsID, obj.ChartOfAccountsTitle
                                    , obj.ChartOfAccountsCode, obj.ChartOfAccountWithParentCode, BudgetObj.CompanyID, BudgetObj.SegmentID, BudgetObj.BudgetAddedBy, obj.ChartOfAccountsLevelInteger
                                    , obj.BudgetCode, obj.BudgetDescription);
                            }
                        }
                    }
                }
                return "true";
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditOrDeleteChartOfAccountsBudget", ex.ToString());
                return "false";
            }
        }
        
        [HttpGet]
        [Route("GetChartOfAccountsBudget")]
        public List<GET_CHART_OF_ACCOUNTS_BUDGET_Result> GetChartOfAccountsBudget(int FinancialYearID, int? BudgetTypeID, long? ChartOfAccountsID, int? CompanyID, long? SegmentID, string SearchQuery, int? Pagenumber = null, int? Pagesize = null)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CHART_OF_ACCOUNTS_BUDGET(FinancialYearID, BudgetTypeID, ChartOfAccountsID, CompanyID, SegmentID, SearchQuery, Pagenumber, Pagesize).ToList<GET_CHART_OF_ACCOUNTS_BUDGET_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetChartOfAccountsBudget", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GetChartOfAccountsForBudgetCreation")]
        public List<GET_CHART_OF_ACCOUNTS_WITH_BUDGETS_Result> GetChartOfAccountsForBudgetCreation(int FinancialYearID, int ChartOfAccountsLevelInteger)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CHART_OF_ACCOUNTS_WITH_BUDGETS(ChartOfAccountsLevelInteger, FinancialYearID).ToList<GET_CHART_OF_ACCOUNTS_WITH_BUDGETS_Result>();
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetChartOfAccountsForBudgetCreation", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("DeleteChartOfAccountsBudget")]
        public bool DeleteChartOfAccountsBudget(long ChartOfAccountsBudgetID, bool BudgetStatus)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    entities.DELETE_CHART_OF_ACCOUNTS_BUDGET(ChartOfAccountsBudgetID, BudgetStatus);
                }

                return true;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/DeleteChartOfAccountsBudget", ex.ToString());

                return false;
            }
        }
        
        [HttpGet]
        [Route("GetChartOfAccountsBudgetForVoucher")]
        public GET_CHART_OF_ACCOUNT_BUDGET_FOR_VOUCHER_Result GetChartOfAccountsBudgetForVoucher(int FinancialYearID, long ChartOfAccountsID, long ChartOfAccountsParentID)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_CHART_OF_ACCOUNT_BUDGET_FOR_VOUCHER(FinancialYearID, ChartOfAccountsID, ChartOfAccountsParentID).ToList<GET_CHART_OF_ACCOUNT_BUDGET_FOR_VOUCHER_Result>()[0];
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GetChartOfAccountsBudgetForVoucher", ex.ToString());
                return null;
            }
        }

        #endregion


        #region EXCEL_READER

        //public static List<T> ReadCSV<T>(T item)
        //{
        //    List<T> items = new List<T>();
        //    //HttpResponseMessage result = null;
        //    var httpRequest = HttpContext.Current.Request;
        //    if (httpRequest.Files.Count > 0)
        //    {
        //        var docfiles = new List<string>();
        //        foreach (string file in httpRequest.Files)
        //        {
        //            var postedFile = httpRequest.Files[file];
        //            var filePath = HttpContext.Current.Server.MapPath("~/Uploads/" + postedFile.FileName);
        //            postedFile.SaveAs(filePath);
        //            docfiles.Add(filePath);
        //            using (TextReader reader = File.OpenText(filePath))
        //            {
        //                CsvReader csv = new CsvReader(reader);
        //                csv.Configuration.Delimiter = ", ";
        //                csv.Configuration.MissingFieldFound = null;
        //                while (csv.Read())
        //                {
        //                    items.Add(csv.GetRecord<T>());
        //                }

        //            }
        //        }
        //    }
        //    return items;
        //}

        //// GET api/BusinessCompanies/ReadExcel
        //[HttpGet]
        //[Route("ReadExcel")]
        //public object ReadExcel()
        //{
        //    try
        //    {
        //        using (Entities entities = new Entities())
        //        {
        //            var res = CsvParsing.ReadCSV(object);
        //            using (Entities entities = new Entities())
        //            {
        //                foreach (var r in res)
        //                {
        //                    entities.ADD_PRODUCTS_CSV(r.ProductTitle, r.ProductPrice);
        //                }
        //            }


        //            //string con = @"Provider=Microsoft.Jet.OLEDB.4.0;Data Source=E:\PROJECTS\ERP_System\Helping\From Aun Bhai\Grouping.xlsx;" +
        //            //            @"Extended Properties='Excel 8.0;HDR=Yes;'";
        //            //using (OleDbConnection connection = new OleDbConnection(con))
        //            //{
        //            //    connection.Open();
        //            //    OleDbCommand command = new OleDbCommand("select * from [Sheet1$]", connection);
        //            //    using (OleDbDataReader dr = command.ExecuteReader())
        //            //    {
        //            //        while (dr.Read())
        //            //        {
        //            //            var row1Col0 = dr[0];
        //            //            //Console.WriteLine(row1Col0);
        //            //        }
        //            //        return dr;
        //            //    }
        //            //}
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/ReadExcel", ex.ToString());
        //        return "false";
        //    }
        //}

        #endregion


        #region INSERT_IN_COA_BY_EXCEL
            
        [HttpPost]
        [Route("ExcelToDbAndThenManagedDataToDB")]
        public string ExcelToDbAndThenManagedDataToDB()
        {
            try
            {
                using (Entities entities = new Entities())
                {

                    var queryResultList = entities.GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL().ToList<GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL_Result>();
                    if (queryResultList.Count > 0)
                    {
                        long? groupingID = null;
                        long? levelOneID = null;
                        long? levelTwoID = null;
                        long? levelThreeID = null;
                        long? levelFourID = null;

                        if (queryResultList[0].Grouping != null)
                        {
                            groupingID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(1, null, 1, null, queryResultList[0].Grouping, -1, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                        }

                        if (queryResultList[0].Level_1 != null)
                        {
                            levelOneID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(2, null, 2, null, queryResultList[0].Level_1, groupingID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                        }

                        if (queryResultList[0].Level_2 != null)
                        {
                            levelTwoID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(3, null, 3, null, queryResultList[0].Level_2, levelOneID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                        }

                        if (queryResultList[0].Level_3 != null)
                        {
                            levelThreeID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(4, null, 4, null, queryResultList[0].Level_3, levelTwoID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                        }

                        if (queryResultList[0].Level_4 != null)
                        {
                            levelFourID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(5, null, 5, null, queryResultList[0].Level_4, levelThreeID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                        }

                        if (queryResultList[0].Level_5 != null)
                        {
                            entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(6, null, 6, null, queryResultList[0].Level_5, levelFourID, null, false, false, null, null, false, null, "-9", null);
                        }


                        for (int i = 1; i < queryResultList.Count; i++)
                        {

                            if (queryResultList[i].Grouping != null && queryResultList[i].Grouping != queryResultList[i - 1].Grouping)
                            {
                                groupingID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(1, null, 1, null, queryResultList[i].Grouping, -1, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                            }

                            if (queryResultList[i].Level_1 != null && queryResultList[i].Level_1 != queryResultList[i - 1].Level_1)
                            {
                                levelOneID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(2, null, 2, null, queryResultList[i].Level_1, groupingID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                            }

                            if (queryResultList[i].Level_2 != null && queryResultList[i].Level_2 != queryResultList[i - 1].Level_2)
                            {
                                levelTwoID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(3, null, 3, null, queryResultList[i].Level_2, levelOneID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                            }

                            if (queryResultList[i].Level_3 != null && queryResultList[i].Level_3 != queryResultList[i - 1].Level_3)
                            {
                                levelThreeID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(4, null, 4, null, queryResultList[i].Level_3, levelTwoID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                            }

                            if (queryResultList[i].Level_4 != null && queryResultList[i].Level_4 != queryResultList[i - 1].Level_4)
                            {
                                levelFourID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(5, null, 5, null, queryResultList[i].Level_4, levelThreeID, null, false, false, null, null, false, null, "-9", null).ToList<long?>()[0];
                            }

                            if (queryResultList[i].Level_5 != null && queryResultList[i].Level_5 != queryResultList[i - 1].Level_5)
                            {
                                entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(6, null, 6, null, queryResultList[i].Level_5, levelFourID, null, false, false, null, null, false, null, "-9", null);
                            }
                        }

                    }
                    return "true";
                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB", ex.ToString());
                return "false";
            }
        }

        #endregion


        #region Reconcilation

        [HttpGet]
        [Route("GET_LAST_CHILD_COA_BY_ID")]
        public List<GET_LAST_CHILD_COA_BY_ID_Result> GET_LAST_CHILD_COA_BY_ID(long coaid)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_LAST_CHILD_COA_BY_ID(coaid).ToList<GET_LAST_CHILD_COA_BY_ID_Result>();

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GET_LAST_CHILD_COA_BY_ID_Result", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GET_Reconciliation_List")]
        public List<GET_Reconciliation_List_Result> GET_Reconciliation_List(long? reconsId)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_Reconciliation_List(reconsId).ToList<GET_Reconciliation_List_Result>();

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GET_Reconciliation_List", ex.ToString());
                return null;
            }
        }

        [HttpGet]
        [Route("GET_Reconciliation_Detail")]
        public List<GET_Reconciliation_Detail_Result> GET_Reconciliation_Detail(long reconsId)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_Reconciliation_Detail(reconsId).ToList<GET_Reconciliation_Detail_Result>();

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GET_Reconciliation_Detail", ex.ToString());
                return null;
            }
        }

        [HttpPost]
        [Route("DeleteReconcilation")]
        public bool DeleteReconcilation(ReconcilationReq reconcilationReq)
        {
            try
            {
                using (Entities entities2 = new Entities())
                {
                    entities2.Edit_Reconciliation(reconcilationReq.ReconcilationId, reconcilationReq.lvl5CoaId, reconcilationReq.reconcilationTitle, reconcilationReq.bankStatementBalance, false);
                }
                return true;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/DeleteReconcilation", ex.ToString());
                return false;
            }
        }
        
        [HttpPost]
        [Route("DeleteReconcilationDetail")]
        public bool DeleteReconcilationDetail(Detail det)
        {
            try
            {
                using (Entities entities2 = new Entities())
                {
                    entities2.Edit_Reconciliation_Detail(det.ReconcilationDetailId, det.ReconciliationDescription, det.ReconciliationDate, det.Amount, false);
                }
                return true;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/DeleteReconcilationDetail", ex.ToString());
                return false;
            }
        }
        
        [HttpPost]
        [Route("AddEditReconcilation")]
        public bool AddEditReconcilation(ReconcilationReq reconcilationReq)
        {
            try
            {

                if (reconcilationReq.ReconcilationId == null)
                {
                    int? reconsId = null;
                    using (Entities entities = new Entities())
                    {

                        reconsId = entities.Add_Reconciliation(reconcilationReq.lvl5CoaId, reconcilationReq.StartDate, reconcilationReq.EndDate, reconcilationReq.reconcilationTitle, reconcilationReq.bankStatementBalance).ToList<int?>()[0];
                    }
                    if (reconcilationReq.ReconcilationDetailList != null && reconcilationReq.ReconcilationDetailList.Count > 0)
                    {
                        foreach (var det in reconcilationReq.ReconcilationDetailList)
                        {
                            using (Entities entities2 = new Entities())
                            {

                                entities2.Add_Reconciliation_Detail(reconsId, det.ReconciliationDescription, det.ReconciliationDate, det.Amount);

                            }
                        }
                    }
                }
                else
                {
                    using (Entities entities = new Entities())
                    {
                        entities.Edit_Reconciliation(reconcilationReq.ReconcilationId, reconcilationReq.lvl5CoaId, reconcilationReq.reconcilationTitle, reconcilationReq.bankStatementBalance, true);
                    }
                    if (reconcilationReq.ReconcilationDetailList != null && reconcilationReq.ReconcilationDetailList.Count > 0)
                    {
                        foreach (var det in reconcilationReq.ReconcilationDetailList)
                        {
                            using (Entities entities2 = new Entities())
                            {
                                if (det.ReconcilationDetailId == null)
                                {
                                    entities2.Add_Reconciliation_Detail(det.ReconciliationId, det.ReconciliationDescription, det.ReconciliationDate, det.Amount);
                                }
                                else
                                {
                                    entities2.Edit_Reconciliation_Detail(det.ReconcilationDetailId, det.ReconciliationDescription, det.ReconciliationDate, det.Amount, det.ReconcilationDetailStatus);
                                }

                            }
                        }
                    }
                }
                return true;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/AddEditReconcilation", ex.ToString());
                return false;
            }
        }
        
        #endregion


        #region BudgetEstimation

        [HttpGet]
        [Route("GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT")]
        public List<GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT_Result> GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT(int? coaid, int? FYID)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT(coaid, FYID).ToList<GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT_Result>();

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT", ex.ToString());
                return null;
            }
        }
        
        [HttpGet]
        [Route("GET_BudgetEstimation_List")]
        public List<GET_BudgetEstimation_NEW_Result> GET_BudgetEstimation_List(int FYID, string searchQuery)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_BudgetEstimation_NEW(searchQuery, FYID).ToList<GET_BudgetEstimation_NEW_Result>();

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GET_BudgetEstimation_List", ex.ToString());
                return null;
            }
        }

        [HttpGet]
        [Route("GET_BudgetEstimationDetail_List")]
        public List<GET_BudgetEstimationDetail_Result> GET_BudgetEstimationDetail_List(int bdgtId)
        {
            try
            {
                using (Entities entities = new Entities())
                {
                    return entities.GET_BudgetEstimationDetail(bdgtId).ToList<GET_BudgetEstimationDetail_Result>();

                }
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/GET_BudgetEstimationDetail_List", ex.ToString());
                return null;
            }
        }
        
        [HttpPost]
        [Route("ADD_BudgetEstimation")]
        public bool ADD_BudgetEstimation(BudgetEstimationReq req)
        {
            try
            {
                int? bdgtEstId = null;
                using (Entities entities = new Entities())
                {


                    bdgtEstId = entities.ADD_Budget_Estimation_NEW(req.Title, req.PreFYTitle, req.CrntFYID, req.BdgtTypeId, req.CrntFYTitle, req.NextFYTitle).ToList<int?>()[0];

                }
                if (req.DetailList != null && req.DetailList.Count > 0)
                {
                    foreach (var det in req.DetailList)
                    {
                        using (Entities entities2 = new Entities())
                        {

                            entities2.ADD_BudgetEstimation_Detail_NEW(bdgtEstId, det.UC, det.ActualAmount, det.BudgetEstimationCrntYearAmount, det.ActualExpOf9MnthAmount, det.ExpectedExpOf3MnthAmount, det.BudgetEstimationNxtYearAmount, det.BudgetEstimationNxtYearDesc, det.TotalRcvd, det.BudgetEstimationNxtYearFYID);

                        }
                    }
                }
                return true;
            }
            catch (Exception ex)
            {
                WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/ADD_BudgetEstimation", ex.ToString());
                return false;
            }
        }
        
        #endregion
    }
}

//*********************************************NOT FINAL***********************************************************************


// POST api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB
//[HttpPost]
//[Route("ExcelToDbAndThenManagedDataToDB")]
//public List<string> ExcelToDbAndThenManagedDataToDB()
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            List<string> returnObj = new List<string>();
//            var queryResultList = entities.GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL().ToList<GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL_Result>();
//            if (queryResultList.Count > 0)
//            {
//                //long? groupingID = null;
//                //long? levelOneID = null;
//                //long? levelTwoID = null;
//                //long? levelThreeID = null;
//                //long? levelFourID = null;

//                if (queryResultList[0].Grouping != null)
//                {
//                    returnObj.Add(queryResultList[0].Grouping);
//                    //groupingID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(1, 1, null, queryResultList[0].Grouping, -1, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                }

//                if (queryResultList[0].Level_1 != null)
//                {
//                    returnObj.Add(queryResultList[0].Level_1);
//                    //levelOneID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(2, 2, null, queryResultList[0].Level_1, groupingID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                }

//                if (queryResultList[0].Level_2 != null)
//                {
//                    returnObj.Add(queryResultList[0].Level_2);
//                    //levelTwoID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(3, 3, null, queryResultList[0].Level_2, levelOneID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                }

//                if (queryResultList[0].Level_3 != null)
//                {
//                    returnObj.Add(queryResultList[0].Level_3);
//                    //levelThreeID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(4, 4, null, queryResultList[0].Level_3, levelTwoID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                }

//                if (queryResultList[0].Level_4 != null)
//                {
//                    returnObj.Add(queryResultList[0].Level_4);
//                    //levelFourID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(5, 5, null, queryResultList[0].Level_4, levelThreeID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                }

//                if (queryResultList[0].Level_5 != null)
//                {
//                    returnObj.Add(queryResultList[0].Level_5);
//                    //entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(6, 6, null, queryResultList[0].Level_5, levelFourID, null, null, null, null, null, null, null, "-9");
//                }


//                for (int i = 1; i < queryResultList.Count; i++)
//                {

//                    if (queryResultList[i].Grouping != null && queryResultList[i].Grouping != queryResultList[i - 1].Grouping)
//                    {
//                        returnObj.Add(queryResultList[i].Grouping);
//                        //groupingID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(1, 1, null, queryResultList[i].Grouping, -1, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                    }

//                    if (queryResultList[i].Level_1 != null && queryResultList[i].Level_1 != queryResultList[i - 1].Level_1)
//                    {
//                        returnObj.Add(queryResultList[i].Level_1);
//                        //levelOneID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(2, 2, null, queryResultList[i].Level_1, groupingID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                    }

//                    if (queryResultList[i].Level_2 != null && queryResultList[i].Level_2 != queryResultList[i - 1].Level_2)
//                    {
//                        returnObj.Add(queryResultList[i].Level_2);
//                        //levelTwoID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(3, 3, null, queryResultList[i].Level_2, levelOneID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                    }

//                    if (queryResultList[i].Level_3 != null && queryResultList[i].Level_3 != queryResultList[i - 1].Level_3)
//                    {
//                        returnObj.Add(queryResultList[i].Level_3);
//                        //levelThreeID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(4, 4, null, queryResultList[i].Level_3, levelTwoID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                    }

//                    if (queryResultList[i].Level_4 != null && queryResultList[i].Level_4 != queryResultList[i - 1].Level_4)
//                    {
//                        returnObj.Add(queryResultList[i].Level_4);
//                        //levelFourID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(5, 5, null, queryResultList[i].Level_4, levelThreeID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                    }

//                    if (queryResultList[i].Level_5 != null && queryResultList[i].Level_5 != queryResultList[i - 1].Level_5)
//                    {
//                        returnObj.Add(queryResultList[i].Level_5);
//                        //entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(6, 6, null, queryResultList[i].Level_5, levelFourID, null, null, null, null, null, null, null, "-9");
//                    }
//                }
//            }
//            return returnObj;
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB", ex.ToString());
//        return null;
//    }
//}




// POST api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB
//[HttpPost]
//[Route("ExcelToDbAndThenManagedDataToDB")]
//public string ExcelToDbAndThenManagedDataToDB()
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {

//            var queryResultList = entities.GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL().ToList<GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL_Result>();
//            if (queryResultList.Count > 0)
//            {
//                int i = 0, j = 0, k = 0, l = 0, m = 0, n = 0;

//                //grouping
//                for (i = 0; i < queryResultList.Count; i++)
//                {
//                    long? groupingID = null;
//                    groupingID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(1, 1, null, queryResultList[i].Grouping, -1, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];

//                    //level1
//                    for (j = 0; j < queryResultList.Count; j++)
//                    {

//                        long? levelOneID = null;
//                        if (queryResultList[j].Level_1 != null && queryResultList[j].Level_1 != "null")
//                        {
//                            if (queryResultList[j].Grouping == queryResultList[i].Grouping)
//                            {
//                                i++;
//                                levelOneID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(2, 2, null, queryResultList[j].Level_1, groupingID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                            }
//                        }



//                        //level2
//                        for (k = 0; k < queryResultList.Count; k++)
//                        {
//                            long? levelTwoID = null;
//                            if (queryResultList[k].Level_2 != null && queryResultList[k].Level_2 != "null")
//                            {
//                                if (queryResultList[m].Level_1 == queryResultList[l].Level_1)
//                                {
//                                    j++; i++;
//                                    levelTwoID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(3, 3, null, queryResultList[k].Level_2, levelOneID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                                }
//                            }



//                            //level3
//                            for (l = 0; l < queryResultList.Count; l++)
//                            {
//                                long? levelThreeID = null;
//                                if (queryResultList[l].Level_3 != null && queryResultList[l].Level_3 != "null")
//                                {
//                                    if (queryResultList[l].Level_2 == queryResultList[k].Level_2)
//                                    {
//                                        k++; j++; i++;
//                                        levelThreeID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(4, 4, null, queryResultList[l].Level_3, levelTwoID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                                    }
//                                }


//                                //level4
//                                for (m = 0; m < queryResultList.Count; m++)
//                                {
//                                    long? levelFourID = null;
//                                    if (queryResultList[m].Level_4 != null && queryResultList[m].Level_4 != "null")
//                                    {
//                                        if (queryResultList[m].Level_3 == queryResultList[l].Level_3)
//                                        {
//                                            l++; k++; j++; i++;
//                                            levelFourID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(5, 5, null, queryResultList[m].Level_4, levelThreeID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                                        }
//                                    }

//                                    //level5
//                                    for (n = 0; n < queryResultList.Count; n++)
//                                    {
//                                        if (queryResultList[n].Level_5 != null && queryResultList[n].Level_5 != "null")
//                                        {
//                                            if (queryResultList[n].Level_4 == queryResultList[m].Level_4)
//                                            {
//                                                m++; l++; k++; j++; i++;
//                                                entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(6, 6, null, queryResultList[n].Level_5, levelFourID, null, null, null, null, null, null, null, "-9");
//                                            }

//                                        }
//                                    }//level5
//                                }//level4
//                            }//level3
//                        }//level2
//                    }//level1
//                }//grouping
//            }


//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB", ex.ToString());
//        return "false";
//    }
//}


//*******************************************************************************************************************


// POST api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB
//[HttpGet]
//[Route("ExcelToDbAndThenManagedDataToDB")]
//public List<string> ExcelToDbAndThenManagedDataToDB()
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            List<string> CheckStructure = new List<string>();
//            var queryResultList = entities.GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL().ToList<GET_CHART_OF_ACCOUNTS_ADDED_BY_EXCEL_Result>();
//            if (queryResultList.Count > 0)
//            {
//                int i = 0, j = 0, k = 0, l = 0, m = 0, n = 0;

//                //grouping
//                for (i = 0; i < queryResultList.Count; i++)
//                {
//                    CheckStructure.Add(queryResultList[i].Grouping);
//                    //long? groupingID = null;
//                    //groupingID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(1, 1, null, queryResultList[i].Grouping, -1, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];

//                    //level1
//                    for (j = 0; j < queryResultList.Count && queryResultList[j].Grouping == queryResultList[i].Grouping && queryResultList[j].Level_1 != null; j++)
//                    {

//                        //long? levelOneID = null;
//                        //if (queryResultList[j].Level_1 != null && queryResultList[j].Level_1 != "null")
//                       // {
//                           // if (queryResultList[j].Grouping == queryResultList[i].Grouping)
//                            //{
//                                //i++;

//                                CheckStructure.Add(queryResultList[j].Level_1);
//                                //levelOneID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(2, 2, null, queryResultList[j].Level_1, groupingID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                           // }
//                       // }



//                        //level2
//                        for (k = 0; k < queryResultList.Count && queryResultList[m].Level_1 == queryResultList[l].Level_1 && queryResultList[k].Level_2 != null; k++)
//                        {
//                            //long? levelTwoID = null;
//                            //if (queryResultList[k].Level_2 != null && queryResultList[k].Level_2 != "null")
//                            //{
//                                //if (queryResultList[m].Level_1 == queryResultList[l].Level_1)
//                                //{
//                                    //j++; i++;

//                                    CheckStructure.Add(queryResultList[k].Level_2);
//                                    //levelTwoID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(3, 3, null, queryResultList[k].Level_2, levelOneID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                                //}
//                           // }



//                            //level3
//                            for (l = 0; l < queryResultList.Count && queryResultList[l].Level_2 == queryResultList[k].Level_2 && queryResultList[l].Level_3 != null; l++)
//                            {
//                                //long? levelThreeID = null;
//                                //if (queryResultList[l].Level_3 != null && queryResultList[l].Level_3 != "null")
//                               // {
//                                   // if (queryResultList[l].Level_2 == queryResultList[k].Level_2)
//                                    //{
//                                        //k++; j++; i++;
//                                        CheckStructure.Add(queryResultList[l].Level_3);
//                                        //levelThreeID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(4, 4, null, queryResultList[l].Level_3, levelTwoID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                                    //}
//                                //}


//                                //level4
//                                for (m = 0; m < queryResultList.Count && queryResultList[m].Level_3 == queryResultList[l].Level_3 && queryResultList[m].Level_4 != null; m++)
//                                {
//                                    //long? levelFourID = null;
//                                    //if (queryResultList[m].Level_4 != null && queryResultList[m].Level_4 != "null")
//                                    //{
//                                        //if (queryResultList[m].Level_3 == queryResultList[l].Level_3)
//                                        //{
//                                            //l++; k++; j++; i++;
//                                            CheckStructure.Add(queryResultList[m].Level_4);

//                                           // levelFourID = entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(5, 5, null, queryResultList[m].Level_4, levelThreeID, null, null, null, null, null, null, null, "-9").ToList<long?>()[0];
//                                       // }
//                                    //}

//                                    //level5
//                                    for (n = 0; n < queryResultList.Count && queryResultList[n].Level_4 == queryResultList[m].Level_4 && queryResultList[n].Level_5 != null; n++)
//                                    {
//                                        //if (queryResultList[n].Level_5 != null && queryResultList[n].Level_5 != "null")
//                                        //{
//                                        //    if (queryResultList[n].Level_4 == queryResultList[m].Level_4)
//                                        //    {
//                                                //m++; l++; k++; j++; i++;
//                                                CheckStructure.Add(queryResultList[n].Level_5);
//                                                //entities.ADD_CHART_OF_ACCOUNTS_BY_LEVELS(6, 6, null, queryResultList[n].Level_5, levelFourID, null, null, null, null, null, null, null, "-9");
//                                           // }

//                                       // }
//                                    }//level5
//                                }//level4
//                            }//level3
//                        }//level2
//                    }//level1
//                }//grouping
//            }


//            return CheckStructure;
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("BusinessCompaniesController" + DateTime.Now.ToString("yyMMdd"), "api/BusinessCompanies/ExcelToDbAndThenManagedDataToDB", ex.ToString());
//        return null;
//    }
//}




//#region PRODUCT_CATEGORY

//// POST api/Products/AddProductCategory
//[HttpPost]
//[Route("AddProductCategory")]
//public string AddProductCategory(ProductHelper.ProductCategoryHelper productCategory)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_ADD_PRODUCT_CATEGORY(productCategory.productCategoryTitle);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/AddProductCategory", ex.ToString());
//        return "false";
//    }
//}

//// POST api/Products/UpdateProductCategory
//[HttpPost]
//[Route("UpdateProductCategory")]
//public string UpdateProductCategory(ProductHelper.ProductCategoryHelper productCategory)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_UPDATE_PRODUCT_CATEGORY(productCategory.productCategoryID,productCategory.productCategoryTitle);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/UpdateProductCategory", ex.ToString());
//        return "false";
//    }
//}

//// POST api/Products/DeleteProductCategory
//[HttpPost]
//[Route("DeleteProductCategory")]
//public string DeleteProductCategory(ProductHelper.ProductCategoryHelper productCategory)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_DELETE_PRODUCT_CATEGORY(productCategory.productCategoryID);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/DeleteProductCategory", ex.ToString());
//        return "false";
//    }
//}


//// GET api/Products/GetProductCategories
//[HttpGet]
//[Route("GetProductCategories")]
//public List<PRODUCT_GET_PRODUCT_CATEGORIES_Result> GetProductCategories(string ProductCategoryTitle)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            return entities.PRODUCT_GET_PRODUCT_CATEGORIES(ProductCategoryTitle).ToList<PRODUCT_GET_PRODUCT_CATEGORIES_Result>();
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/GetProductCategories", ex.ToString());
//        return null;
//    }
//}



//#endregion

//#region PRODUCT_PACKS

//// POST api/Products/AddProductPack
//[HttpPost]
//[Route("AddProductPack")]
//public string AddProductPack(ProductHelper.ProductPacksHelper productPack)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_CREATE_PRODUCT_PACK(productPack.ProductID,productPack.Description,productPack.ProductsQuantity);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/AddProductPack", ex.ToString());
//        return "false";
//    }
//}

//// POST api/Products/UpdateProductPack
//[HttpPost]
//[Route("UpdateProductPack")]
//public string UpdateProductPack(ProductHelper.ProductPacksHelper productPack)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_UPDATE_PRODUCT_PACK(productPack.ProductsPackID, productPack.ProductID, productPack.Description, productPack.ProductsQuantity, productPack.ProductsPackStatus);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/UpdateProductPack", ex.ToString());
//        return "null";
//    }
//}

//#endregion

//#region PRODUCTS

//// POST api/Products/AddProduct
//[HttpPost]
//[Route("AddProduct")]
//public string AddProduct(ProductHelper.AddProductHelper productHelper)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_ADD_PRODUCT(productHelper.ProductTitle, productHelper.ProductDescription, productHelper.ProductCategoryID, 
//                                         productHelper.ProductColor, productHelper.ProductSize, productHelper.ProductLength, productHelper.ProductHeight, 
//                                         productHelper.ProductWidth, productHelper.AddedBy);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/AddProduct", ex.ToString());
//        return "false";
//    }
//}

//// POST api/Products/UpdateProduct
//[HttpPost]
//[Route("UpdateProduct")]
//public string UpdateProduct(ProductHelper.UpdateProductHelper productHelper)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_UPDATE_PRODUCT(productHelper.ProductID, productHelper.ProductTitle, productHelper.ProductDescription, productHelper.ProductCategoryID,
//                                         productHelper.ProductColor, productHelper.ProductSize, productHelper.ProductLength, productHelper.ProductWidth,
//                                         productHelper.ProductHeight, productHelper.UpdatedBy,productHelper.UpdateRemarks);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/UpdateProduct", ex.ToString());
//        return "false";
//    }
//}

//// POST api/Products/DeleteProduct
//[HttpPost]
//[Route("DeleteProduct")]
//public string DeleteProduct(ProductHelper.DeleteProductHelper productHelper)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            entities.PRODUCT_DELETE_PRODUCT(productHelper.ProductID, productHelper.UpdatedBy, productHelper.UpdateRemarks);
//            return "true";
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/DeleteProduct", ex.ToString());
//        return "false";
//    }
//}


//// GET api/Products/GetProducts
//[HttpGet]
//[Route("GetProducts")]
//public List<PRODUCT_GET_PRODUCTS_BY_PRODUCT_CATEGORY_ID_AND_PRODUCT_TITLE_Result> GetProducts(int? productCategoryID, string searchQuery,int? pageNumber,int? pageSize)
//{
//    try
//    {
//        using (Entities entities = new Entities())
//        {
//            return entities.PRODUCT_GET_PRODUCTS_BY_PRODUCT_CATEGORY_ID_AND_PRODUCT_TITLE(productCategoryID, searchQuery, pageNumber, pageSize).ToList<PRODUCT_GET_PRODUCTS_BY_PRODUCT_CATEGORY_ID_AND_PRODUCT_TITLE_Result>();
//        }
//    }
//    catch (Exception ex)
//    {
//        WebConfigConstants.EXCEPTION_LOG("ProductsController" + DateTime.Now.ToString("yyMMdd"), "api/Products/GetProducts", ex.ToString());
//        return null;
//    }
//}

//#endregion
