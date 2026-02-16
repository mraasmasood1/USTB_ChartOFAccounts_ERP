(function () {
    'use strict';

    angular
        .module('fuse')
        .factory('api', apiService);

    /** @ngInject */
    function apiService($resource, $http) {

        var api = {};

        // Base Url

        /**
         * BASE URL 
         */


        // Live Temporary/Permanent IP
        //  api.baseUrl = 'http://116.58.21.12:8013/';
         
        // LOCAL IP
       api.baseUrl = 'http://localhost:8013/';



        // var mainInfo = $http.get('content.json').success(function(response) {
        //     return response.data;
        // });

        // $http({ method: 'GET', url: '/app/data/constants/cons.json' }).success(function (data, status, headers, config) {
        //     console.log(data);
        //     api.baseUrl = data.BaseURL;
        //     console.log(api.baseUrl);
        // });
        //  api.baseUrl = 'http://172.16.20.139:8090/';







        /**
         * Authentication API Controller
         */

        api.GetAccessTokken = $resource(api.baseUrl + '/token', {}, { method: 'POST', param: { GetAccessTokkenDetails: '@getAccessTokkenDetails' } });
        api.TeacherLogin = $resource(api.baseUrl + '', { Email: '@emailAddress', Password: '@password' }, { method: 'GET' });
        api.GetTeacherInfo = $resource(api.baseUrl + '', {}, { method: 'GET' });




        api.UserInfo = api.baseUrl + "api/Account/UserInfo";
        api.ChangePassword = api.baseUrl + "api/Account/ChangePassword";

        /**
         * BusinessCompanies API Controller
         */

        api.GetBusinessesBySearchQueryAndCode = api.baseUrl + "api/BusinessCompanies/GetBusinessesBySearchQueryAndCode";
        api.AddEditOrDeleteCompanies = api.baseUrl + "api/BusinessCompanies/AddEditOrDeleteCompanies"
        api.AddEditOrDeleteBusinesses = api.baseUrl + "api/BusinessCompanies/AddEditOrDeleteBusinesses";
        api.GetCompaniesBySearchQueryAndCode = api.baseUrl + "api/BusinessCompanies/GetCompaniesBySearchQueryAndCode";
        api.AddEditOrDeleteSegments = api.baseUrl + "api/BusinessCompanies/AddEditOrDeleteSegments";
        api.GetSegmentsBySearchQueryAndCompanyID = api.baseUrl + "api/BusinessCompanies/GetSegmentsBySearchQueryAndCompanyID";
        api.GetChartOfAccountsAndLevels = api.baseUrl + "api/BusinessCompanies/GetChartOfAccountsAndLevels";
        api.AddEditOrDeleteChartOfAccounts = api.baseUrl + "api/BusinessCompanies/AddEditOrDeleteChartOfAccounts";
        api.AddEditOrDeleteTransactions = api.baseUrl + "api/BusinessCompanies/AddEditOrDeleteTransactions";
        api.GetTransactionDetails = api.baseUrl + "api/BusinessCompanies/GetTransactionDetails";
        api.GetChartOfAccountsBudget = api.baseUrl + "api/BusinessCompanies/GetChartOfAccountsBudget";
        api.AddEditOrDeleteChartOfAccountsBudget = api.baseUrl + "api/BusinessCompanies/AddEditOrDeleteChartOfAccountsBudget";
        api.GetTrialBalanceReport = api.baseUrl + "api/BusinessCompanies/GetTrialBalanceReport";
        api.GetFinancialYears = api.baseUrl + "api/BusinessCompanies/GetFinancialYears";
        api.DeleteChartOfAccountsBudget = api.baseUrl + "api/BusinessCompanies/DeleteChartOfAccountsBudget";
        api.GetVoucherRemarks = api.baseUrl + "api/BusinessCompanies/GetVoucherRemarks";

        /**
         * Management API Controller
         */

        api.AddEditOrDeleteCompanyFinancialYears = api.baseUrl + "api/Management/AddEditOrDeleteCompanyFinancialYears";
        api.GetCompanyHomeCurrencies = api.baseUrl + "api/Management/GetCompanyHomeCurrencies";
        api.GetCompanyTypes = api.baseUrl + "api/Management/GetCompanyTypes";
        api.AddEditOrDeleteCompanyHomeCurrencies = api.baseUrl + "api/Management/AddEditOrDeleteCompanyHomeCurrencies";
        api.AddEditOrDeleteCompanyTypes = api.baseUrl + "api/Management/AddEditOrDeleteCompanyTypes";
        api.GetChartOfAccountLevels = api.baseUrl + "api/Management/GetChartOfAccountLevels";
        api.GetBudgetTypes = api.baseUrl + "api/Management/GetBudgetTypes";


        api.GetCountries = api.baseUrl + "api/Management/GetCountries";
        api.GetStates = api.baseUrl + "api/Management/GetStates";
        api.GetCitiesByStateID = api.baseUrl + "api/Management/GetCitiesByStateID";
        api.GetAreasByCityID = api.baseUrl + "api/Management/GetAreasByCityID";

        api.AddEditOrDeleteArea = api.baseUrl + "api/Management/AddEditOrDeleteArea";
        api.GetVoucherTypes = api.baseUrl + "api/Management/GetVoucherTypes";
        api.GetTransactions = api.baseUrl + "api/BusinessCompanies/GetTransactions";
        api.GetFixedAssetsScheduleReport = api.baseUrl + "api/BusinessCompanies/GetFixedAssetsScheduleReport";
        api.GetOperatingFixedAssetDepreciationReport = api.baseUrl + "api/BusinessCompanies/GetOperatingFixedAssetDepreciationReport";

        api.GetFinancialYears = api.baseUrl + "api/BusinessCompanies/GetFinancialYears";
        api.GetBalanceSheetAndIncomeExpenditureReport = api.baseUrl + "api/BusinessCompanies/GetBalanceSheetAndIncomeExpenditureReport";

        api.GetAvailableTransactionNumberAndVoucherNumber = api.baseUrl + "api/BusinessCompanies/GetAvailableTransactionNumberAndVoucherNumber";
        api.AddEditOpeningBlnc = api.baseUrl + "api/BusinessCompanies/AddEditOpeningBlnc";

        api.UploadedUserImagesUrl = "Uploads/Users/Images/";
        api.AddOrUpdateTransactionDocument = api.baseUrl + "api/BusinessCompanies/AddOrUpdateTransactionDocument";
        api.UploadUserImage = api.baseUrl + "api/Management/UploadUserImage";
        api.GetSupportingDocumentsByTransactionID = api.baseUrl + "api/BusinessCompanies/GetSupportingDocumentsByTransactionID";
        api.GetChartOfAccountsBudgetForVoucher = api.baseUrl + "api/BusinessCompanies/GetChartOfAccountsBudgetForVoucher";
        api.GetChartOfAccountsForBudgetCreation = api.baseUrl + "api/BusinessCompanies/GetChartOfAccountsForBudgetCreation";
        api.AddEditUOC = api.baseUrl + "api/BusinessCompanies/AddEditUOC";
        api.GET_LAST_CHILD_COA_BY_ID = api.baseUrl + "api/BusinessCompanies/GET_LAST_CHILD_COA_BY_ID";

        api.AddEditReconcilation = api.baseUrl + "api/BusinessCompanies/AddEditReconcilation";

        api.GET_Reconciliation_List = api.baseUrl + "api/BusinessCompanies/GET_Reconciliation_List";
        api.GET_Reconciliation_Detail = api.baseUrl + "api/BusinessCompanies/GET_Reconciliation_Detail?reconsId=";
        api.DeleteReconcilation = api.baseUrl + "api/BusinessCompanies/DeleteReconcilation";
        api.DeleteReconcilationDetail = api.baseUrl + "api/BusinessCompanies/DeleteReconcilationDetail";
        api.GET_BudgetEstimation_List = api.baseUrl + "api/BusinessCompanies/GET_BudgetEstimation_List";
        api.GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT = api.baseUrl + "api/BusinessCompanies/GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT";
        api.ADD_BudgetEstimation = api.baseUrl + "api/BusinessCompanies/ADD_BudgetEstimation";
        api.GetGeneralLedgerReport = api.baseUrl + "api/BusinessCompanies/GetGeneralLedgerReport";
        api.GetVoucherDebitCreditRemarks = api.baseUrl + "api/BusinessCompanies/GetVoucherDebitCreditRemarks";
        api.AddOrDeleteChequeBook = api.baseUrl + "api/BusinessCompanies/AddOrDeleteChequeBook";
        api.GetChequeBooks = api.baseUrl + "api/BusinessCompanies/GetChequeBooks";
        api.GetChequeDetails = api.baseUrl + "api/BusinessCompanies/GetChequeDetails";
        api.GetTransactionsForApprovals = api.baseUrl + "api/BusinessCompanies/GetTransactionsForApprovals";
        api.GetApprovalTypes = api.baseUrl + "api/BusinessCompanies/GetApprovalTypes";
        api.MarkTransactionApprovalByUserTypeID = api.baseUrl + "api/BusinessCompanies/MarkTransactionApprovalByUserTypeID";

        return api;
    }
})();