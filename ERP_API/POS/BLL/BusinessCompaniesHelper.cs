using POS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace POS.BLL
{
    public class BusinessCompaniesHelper
    {

        public class ExcelFileCOA
        {
            public int? ChartOfAccountsLevelID { get; set; }
            public int? ChartOfAccountsLevelInteger { get; set; }
            public int? ChartOfAccountsParentID { get; set; }

        }

        public class ChartOfAccountDetail
        {
            public int? ChartOfAccountsParentID { get; set; }
            public string ChartOfAccountsTitle { get; set; }
            public bool? IsMain { get; set; }
            public long? COID { get; set; } //ChartOfAccountsID
            public bool? IsAccumulatedDepreciation { get; set; }
        }

        public class AddOrEditChartOfAccounts
        {
            public long? ChartOfAccountsID { get; set; }
            public int? ChartOfAccountsLevelID { get; set; }
            public int? ChartOfAccountsLevelInteger { get; set; }
            public string ChartOfAccountsTitle { get; set; }
            public string ChartOfAccountsDescription { get; set; }
            public string UtilizationCode { get; set; }
            public List<ChartOfAccountDetail> ChartOfAccountDetailLsit { get; set; }
            public string ChartOfAccountsCode { get; set; }
            public int? ChartOfAccountsCodeInteger { get; set; }
            public string ChartOfAccountWithParentCode { get; set; }
            public int? ChartOfAccountsBusinessID { get; set; }
            public bool ChartOfAccountsIsCredited { get; set; }
            public bool ChartOfAccountsIsDepreciated { get; set; }
            public long? ChartOfAccountsDepreciationOfID { get; set; }
            public bool ChartOfAccountsIsMonthlyDepreciation { get; set; }
            public int? ChartOfAccountsWillDepreciateIn { get; set; }
            public float? ChartOfAccountsDepreciationPercentage { get; set; }
            public string ChartOfAccountsAddedBy { get; set; }
            public string ChartOfAccountsUpdatedBy { get; set; }
            public bool? ChartOfAccountsStatus { get; set; }
            public float? DebitAmount { get; set; }
            public float? CreditAmount { get; set; }
        }

        public class AddChartOfAccountsOpeningBalance
        {
            public long? ChartOfAccountsID { get; set; }
            public int? ChartOfAccountsParentID { get; set; }
            public float? DebitAmount { get; set; }
            public float? CreditAmount { get; set; }
            public bool IsOpenBlncAdded { get; set; }
        }

        public class AddOrEditChartOfAccountsBudget
        {
            public int? FinancialYearID { get; set; }
            public int? BudgetTypeID { get; set; }
            public int? CompanyID { get; set; }
            public long? SegmentID { get; set; }
            public string BudgetAddedBy { get; set; }
            public string BudgetUpdatedBy { get; set; }
            public List<BudgetList> BudgetsList { get; set; }
        }
        
        public class BudgetList
        {
            public long? ChartOfAccountsBudgetID { get; set; }
            public decimal? Budget { get; set; }
            public long? ChartOfAccountsID { get; set; }
            public string ChartOfAccountsTitle { get; set; }
            public string ChartOfAccountsCode { get; set; }
            public int? ChartOfAccountsLevelInteger { get; set; }
            public string ChartOfAccountWithParentCode { get; set; }
            public bool? BudgetStatus { get; set; }
            public string BudgetCode { get; set; }
            public string BudgetDescription { get; set; }
        }

        public class ApprovalObjForTransaction
        {
            public List<TransactionApprovalList> ApprovalsList { get; set; }
        }

        public class TransactionApprovalList
    {
            public long? TransactionID { get; set; }
            public int? UserTypeID { get; set; }
            public int? ApprovalTypeID { get; set; }
            public string AspNetUserID { get; set; }
        }

        public class AddOrEditBusiness
        {
            public int? BusinessID { get; set; }
            public string BusinessName { get; set; }
            public string BusinessDescription { get; set; }
            public string BusinessAddedBy { get; set; }
            public string BusinessUpdatedBy { get; set; }
            public bool? BusinessStatus { get; set; }
        }

        public class AddOrEditCompany
        {
            public int? CompanyID { get; set; }
            public string CompanyName { get; set; }
            public string CompanyDescription { get; set; }
            public int? BusinessID { get; set; }
            public int? CompanyTypeID { get; set; }
            public int? CompanyHomeCurrencyID { get; set; }
            //public int? FinancialYearStartDay { get; set; }
            //public int? FinancialYearStartMonth { get; set; }
            //public int? FinancialYearEndDay { get; set; }
            //public int? FinancialYearEndMonth { get; set; }
            //public int? FinancialYearID { get; set; }
            public string CompanyAddedBy { get; set; }
            public string CompanyUpdatedBy { get; set; }
            public bool? CompanyStatus { get; set; }
        }

        public class AddOrEditTransactions
        {
            public long? TransactionID { get; set; }
            public string TransactionNarration { get; set; }
            public string SegmentDescription { get; set; }
            public int? TransactionTypeID { get; set; }
            public int? VoucherTypeID { get; set; }
            public long? SegmentID { get; set; }
            public DateTime? VoucherDate { get; set; }
            public bool? IsCapital { get; set; }
            public int? SubCostCenterID { get; set; }
            public string TransactionAddedBy { get; set; }
            public string TransactionUpdatedBy { get; set; }
            public string TransactionNumber { get; set; }
            public string VoucherNumber { get; set; }
            public int? VoucherNumberInteger { get; set; }
            public bool? TransactionStatus { get; set; }
            public string DebitCreditRemarks { get; set; }
            public int FinancialYearID { get; set; }
            public int CompanyID { get; set; }

            //For Cheque Info
            public long? ChequeNumber { get; set; }
            public long? ChequeBookDetailID { get; set; }
            public string ChequePayeeTitle { get; set; }
            public string ChequeAmountInWords { get; set; }
            public decimal? ChequeAmount { get; set; }
            public long? ChequeCOAID { get; set; }
            
            public long? OldChequeBookDetailID { get; set; }
            public long? OldChequeCOAID { get; set; }

            //For User Approvals
            public int UserTypeID { get; set; }
            public string PreparerUserID { get; set; }
            public int? PreparerApprovalTypeID { get; set; }
            public DateTime? PreparerApprovalDateTime { get; set; }
            public string ReviewerUserID { get; set; }
            public int? ReviewerApprovalTypeID { get; set; }
            public DateTime? ReviewerApprovalDateTime { get; set; }
            public string ApproverUserID { get; set; }
            public int? ApproverApprovalTypeID { get; set; }
            public DateTime? ApproverApprovalDateTime { get; set; }
            public string AuditUserID { get; set; }
            public int? AuditApprovalTypeID { get; set; }
            public DateTime? AuditApprovalDateTime { get; set; }
            public int? TransactionApprovalTypeID { get; set; }

            public List<AddOrEditTransactionDetails> TransactionDetailsList { get; set; }
            public List<TransactionSupportingDoscuments> SupportingDocuments { get; set; }
        }

        public class TransactionDocumentsList
        {
            public List<TransactionSupportingDoscuments> SupportingDocuments { get; set; }
        }

        public class TransactionSupportingDoscuments
        {
            public long? TransactionDocumentID { get; set; }
            public long? TransactionID { get; set; }
            public string DocumentTitle { get; set; }
            public string DocumentFileName { get; set; }
            public bool Status { get; set; }
        }

        public class TransactionAllData
        {
            public GET_TRANSACTION_DATA_BY_TRANSACTION_ID_Result TransactionObj { get; set; }
            public List<GET_TRANSACTIONS_DETAILS_Result> TransactionDetailList { get; set; }
        }

        public class GetTransactionDetailsObj
        {
            public double? OpeningBalance { get; set; }

            public List<GET_TRANSACTIONS_DETAILS_Result> TransactionDetailsList { get; set; }
        }

        public class AddOrEditTransactionDetails
        {
            public long? TransactionDetailID { get; set; }
            //public long? TransactionID { get; set; }
            
            public int? ChartOfAccountsParentID { get; set; }
            public int? SubCostCenterID { get; set; }
            public string TransactionDetailNarration { get; set; }
            public float? DebitAmount { get; set; }
            public float? CreditAmount { get; set; }
            public long? ChartOfAccountsID { get; set; }
            public string TransactionDetailUpdatedBy { get; set; }
            public bool? TransactionDetailStatus { get; set; }
            public int? ParentEntryNumber { get; set; }
            public float? EntryNumber { get; set; }
        }

        public class AddOrEditSegment
        {
            public long? SegmentID { get; set; }
            public string SegmentName { get; set; }
            public string SegmentDescription { get; set; }
            public int? CompanyID { get; set; }
            public string SegmentImage { get; set; }
            public string SegmentEmail { get; set; }
            public string SegmentContactPerson { get; set; }
            public string SegmentContactPhone { get; set; }
            public string SegmentFax { get; set; }
            public string SegmentNTN { get; set; }
            public string SegmentCNIC { get; set; }
            public string SegmentAddedBy { get; set; }
            public string SegmentyUpdatedBy { get; set; }
            public bool? SegmentStatus { get; set; }
            public List<AddOrEditSegmentContacts> SegmentContactsList { get; set; }
            public List<AddOrEditSegmentAddresses> SegmentAddressesList { get; set; }
        }

        public class AddOrEditSegmentContacts
        {
            public int? SegmentContactID { get; set; }
            public string SegmentContactPhone { get; set; }
            public long? SegmentID { get; set; }
            public string SegmentContactAddedBy { get; set; }
            public string SegmentContactUpdatedBy { get; set; }
            public bool? SegmentContactStatus { get; set; }
        }

        public class AddOrEditSegmentAddresses
        {
            public int? SegmentAddressID { get; set; }
            public long? SegmentID { get; set; }
            public int? SegmentCountryID { get; set; }
            public string CountryTitle { get; set; }
            public int? SegmentStateID { get; set; }
            public string StateTitle { get; set; }
            public int? SegmentCityID { get; set; }
            public string CityTitle { get; set; }
            public int? SegmentAreaID { get; set; }
            public string AreaTitle { get; set; }
            public string SegmentStreetAddress { get; set; }
            public string SegmentZipCode { get; set; }
            public string SegmentContactPerson { get; set; }
            public string SegmentContactPhone { get; set; }
            public string SegmentFax { get; set; }
            public string SegmentNTN { get; set; }
            public string SegmentCNIC { get; set; }
            public string SegmentAddressAddedBy { get; set; }
            public string SegmentAddressUpdatedBy { get; set; }
            public bool? SegmentAddressStatus { get; set; }
        }


        public class SegmentsBLL : GET_SEGMENTS_BY_SEARCH_QUERY_AND_COMPANY_ID_Result
        {
            public List<GET_SEGMENT_CONTACT_NUMBERS_Result> SegmentContactsList { get; set; }
            public List<GET_SEGMENT_ADDRESSES_Result> SegmentAddressesList { get; set; }
        }

        public class GetChartOfAccounts
        {
            public long? ChartOfAccountsID { get; set; }
            public int? ChartOfAccountsCodeInteger { get; set; }
            public long? ChartOfAccountsParentID { get; set; }
            public int? ChartOfAccountsLevelInteger { get; set; }
            public int? ChartOfAccountsBusinessID { get; set; }
            public bool? ChartOfAccountsIsCredited { get; set; }
            public bool? ChartOfAccountsIsDepreciated { get; set; }
            public long? ChartOfAccountsDepreciationOfID { get; set; }
            public double? ChartOfAccountsDepreciationPercentage { get; set; }
            public bool? ChartOfAccountsIsMonthlyDepreciation { get; set; }
            public string SearchQuery { get; set; }
            public int? Pagenumber { get; set; } = null;
            public int? Pagesize { get; set; } = null;
        }

        public class OperatingFixedAssetCalculationReport
        {
            public long ChartOfAccountsLevel4ID { get; set; }
            public string ChartOfAccountsLevel4Title { get; set; }
            public Nullable<double> DepreciationPercentage { get; set; }
            public Nullable<int> WillDepreciateIn { get; set; }
            public bool IsMonthlyDepreciation { get; set; }
            public double? TotalDepreciationAmount { get; set; }

            public List<OperatingFixedAssetCalculationDetails> Level5COAList { get; set; }
        }

        public class OperatingFixedAssetCalculationDetails
        {
            public long ChartOfAccountsID { get; set; }
            public string UtilizationCode { get; set; }
            //public Nullable<int> ChartOfAccountsLevelID { get; set; }
           // public Nullable<int> ChartOfAccountsLevelInteger { get; set; }
            public string ChartOfAccountsTitle { get; set; }
            public string ChartOfAccountsDescription { get; set; }
            public Nullable<long> ChartOfAccountsParentID { get; set; }
            public string ChartOfAccountsCode { get; set; }
            //public Nullable<int> ChartOfAccountsCodeInteger { get; set; }
            //public string ChartOfAccountWithParentCode { get; set; }
            //public Nullable<int> ChartOfAccountsBusinessID { get; set; }
            //public bool ChartOfAccountsIsCredited { get; set; }
            //public bool ChartOfAccountsIsDepreciated { get; set; }
            //public Nullable<long> ChartOfAccountsDepreciationOfID { get; set; }
            //public Nullable<double> ChartOfAccountsDepreciationPercentage { get; set; }
            //public bool ChartOfAccountsIsMonthlyDepreciation { get; set; }
            //public Nullable<int> ChartOfAccountsWillDepreciateIn { get; set; }
            //public System.DateTime ChartOfAccountsAddedDateTime { get; set; }
            //public string ChartOfAccountsAddedBy { get; set; }
            //public Nullable<System.DateTime> ChartOfAccountsUpdatedDateTime { get; set; }
            //public string ChartOfAccountsUpdatedBy { get; set; }
            //public bool ChartOfAccountsStatus { get; set; }
            //public Nullable<double> CreditAmount { get; set; }
            //public Nullable<double> DebitAmount { get; set; }
            //public string TransactionNumber { get; set; }
            //public long TransactionDetailID { get; set; }
            //public Nullable<long> TransactionID { get; set; }
            //public string VoucherNumber { get; set; }
            //public Nullable<System.DateTime> VoucherDate { get; set; }
            //public System.DateTime TransactionAddedDateTime { get; set; }
            public double? DepreciationAmount { get; set; }
        }
        
        public class TrialBalanceReport
        {
            public List<UniqueCompanies> UniqueCompanyList { get; set; }

            public List<UniqueCOA> UniqueCOAList { get; set; }
        }

        public class UniqueCompanies
        {
            public int? CompanyID { get; set; }
            public string CompanyName { get; set; }
        }

        public class UniqueCOA
        {
            public Nullable<long> ChartOfAccountsID { get; set; }
            public string ChartOfAccountsTitle { get; set; }
            public string ParentChartOfAccountsTitle { get; set; }
            public string UtilizationCode { get; set; }
            public string ChartOfAccountsCode { get; set; }
            public string ChartOfAccountWithParentCode { get; set; }
            public Nullable<int> ChartOfAccountsLevelID { get; set; }
            public Nullable<int> ChartOfAccountsLevelInteger { get; set; }
            public string ChartOfAccountsLevelTitle { get; set; }
            public Nullable<long> GroupingID { get; set; }

            public List<CompanyWiseTrialBalanceData> CompanyWiseTrialBalanceDataList { get; set; }
        }

        public class CompanyWiseTrialBalanceData
        {
            public int? CompanyID { get; set; }
            public string CompanyName { get; set; }

            public Nullable<double> OpeningBalance { get; set; }
            public Nullable<double> DebitAmount { get; set; }
            public Nullable<double> CreditAmount { get; set; }
        }
    }
}