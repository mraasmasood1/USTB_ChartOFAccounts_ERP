(function () {
    'use strict';

    /**
     * Main module of the Fuse
     */
    angular
        .module('fuse', [

            // Common 3rd Party Dependencies
            'uiGmapgoogle-maps',
            'textAngular',
            'xeditable',

            // Core
            'app.core',

            // Navigation
            'app.navigation',

            // Toolbar
            'app.toolbar',

            // Quick Panel
            'app.quick-panel',

            //Login
            'app.auth.login-v2',


            //HomePage
            'app.HomePage',

            'app.businessEntities',

            'app.chartOfAccounts',

            'app.vouchers',


            'app.currency',

            'app.companyType',
            // 'app.LedgerBalance',

            'app.companies',

            'app.segments',
            'app.Accounts',
            'app.HrManagment',
            'app.Procurement',
            'app.Inventory',
            'app.VoucherDetails',
            'app.detailOfAccout',
            'app.BalanceSheetReport',
            'app.aboutcampusadmin',

            'app.IncomeAndExpenditureReport',

            'app.dashboards',
            'app.GeneralLedgerReport'

        ]);
})();