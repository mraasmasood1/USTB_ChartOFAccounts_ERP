(function () {
    'use strict';

    angular
        .module('app.toolbar')
        .controller('ToolbarController', ToolbarController);

    /** @ngInject */
    function ToolbarController(StorageService, localStorageService, Constants, firebaseService, firebaseObj, KeyService, api, $rootScope, $q, $state, $timeout, $mdSidenav, $translate, $mdToast, msNavigationService, $location) {
        var vm = this;
        vm.CurrentUser = null;
        vm.currentSatate = null;



        // Data
        $rootScope.global = {
            search: ''
        };


        // Methods
        vm.toggleSidenav = toggleSidenav;
        $rootScope.logout = logout;
        vm.changeLanguage = changeLanguage;
        vm.setUserStatus = setUserStatus;
        vm.toggleHorizontalMobileMenu = toggleHorizontalMobileMenu;
        vm.toggleMsNavigationFolded = toggleMsNavigationFolded;

        vm.viewprofile = viewprofile;
        $rootScope.Uservalidation = Uservalidation;
        vm.getNotifications = getNotifications;
        //////////



        init();

        /**
         * Initialize
         */
        function init() {


            vm.UserinfoObj = Constants.getUserInfo();
            vm.UserTypes = Constants.getUserTypes();
            // $rootScope.Uservalidation();
            Permissions();
            // SESSION_MANAGEMENT();
        }

        function Uservalidation() {
            console.log("validation");
            // var CampusInfo = StorageService.getItem(localStorageService, 'CampusInfo');
            // if (CampusInfo == null) {
            //     $location.path('/login');
            // }
        }

        /**
         * Toggle sidenav
         *
         * @param sidenavId
         */
        function toggleSidenav(sidenavId) {
            $mdSidenav(sidenavId).toggle();
            // $rootScope.GetActivitylogAndChat("Ali ID");

        }

        /**
         * Sets User Status
         * @param status
         */
        function setUserStatus(status) {
            vm.userStatus = status;
        }

        /**
         * Logout Function
         */


        function logout() {
            // Do logout here..
            // StorageService.setItem(localStorageService, KeyService.getConstantsKey().SELECTED_STUDENT, null, 'localStorage');
            // last User Email
            // StorageService.setItem(localStorageService, "lue", null, 'localStorage');
            // // last User Password
            // StorageService.setItem(localStorageService, "lpw", null, 'localStorage');

            localStorage.clear();

            $location.path('/login');
        }

        /**
         * Change Language
         */
        function changeLanguage(lang) {
            vm.selectedLanguage = lang;

            /**
             * Show temporary message if user selects a language other than English
             *
             * angular-translate module will try to load language specific json files
             * as soon as you change the language. And because we don't have them, there
             * will be a lot of errors in the page potentially breaking couple functions
             * of the template.
             *
             * To prevent that from happening, we added a simple "return;" statement at the
             * end of this if block. If you have all the translation files, remove this if
             * block and the translations should work without any problems.
             */
            if (lang.code !== 'en') {
                var message = 'Fuse supports translations through angular-translate module, but currently we do not have any translations other than English language. If you want to help us, send us a message through ThemeForest profile page.';

                $mdToast.show({
                    template: '<md-toast id="language-message" layout="column" layout-align="center start"><div class="md-toast-content">' + message + '</div></md-toast>',
                    hideDelay: 7000,
                    position: 'top right',
                    parent: '#content'
                });

                return;
            }

            // Change the language
            $translate.use(lang.code);
        }

        /**
         * Toggle horizontal mobile menu
         */
        function toggleHorizontalMobileMenu() {
            vm.bodyEl.toggleClass('ms-navigation-horizontal-mobile-menu-active');
        }

        /**
         * Toggle msNavigation folded
         */
        function toggleMsNavigationFolded() {
            msNavigationService.toggleFolded();
        }


        function viewprofile() {
            $state.go("app.about_campusadmin");
        }

        function getNotifications($mdOpenMenu, ev) {

            // setInterval(function() {
            //     vm.showloader = false;
            //     vm.shownotificationspanal = true;
            // }, 10000, 20000)

            $mdOpenMenu(ev);
        }

        //======= CUSTOM FUNCTIONS ========


        vm.Permissions = Permissions;
        function Permissions() {
            // PREPARER: 1,
            // REVIEWER: 2,
            // APPROVER: 3,
            // AUDIT: 4,
            // MASTER: 5
            console.log("okokok");
            switch (vm.UserinfoObj.UserTypeID) {
                case vm.UserTypes.PREPARER:
                    msNavigationService.deleteItem('viewBudget');
                    msNavigationService.deleteItem('addeditBudget');
                    msNavigationService.deleteItem('BudgetReport');
                    msNavigationService.deleteItem('CashBook');
                    msNavigationService.deleteItem('BankReconciliationStatement');
                    msNavigationService.deleteItem('AddEditBankReconciliationStatement');
                    msNavigationService.deleteItem('BankReconciliationStatementDetails');
                    msNavigationService.deleteItem('ChequBook');
                    msNavigationService.deleteItem('CreateBudgetWithUC');
                    msNavigationService.deleteItem('DepreciationCal');
                    msNavigationService.deleteItem('Accounts.approvalactivities');
                    msNavigationService.deleteItem('Accounts.FixedAssetMngmnt');
                    msNavigationService.deleteItem('Accounts.CashAndBankMngmnt');
                    msNavigationService.deleteItem('Accounts.Reports.BalanceSheetReport');
                    msNavigationService.deleteItem('Accounts.Reports.IncomeAndExpenditureReport');
                    msNavigationService.deleteItem('Accounts.Reports.GeneralLedgerReport');
                    msNavigationService.deleteItem('Accounts.Reports.FixedAssetsSchedule');
                    break;

                case vm.UserTypes.REVIEWER:

                    break;
                case vm.UserTypes.APPROVER:

                    break;
                case vm.UserTypes.AUDIT:
                    msNavigationService.deleteItem('Accounts.Vouchers.AddEditVoucher');
                    
                    break;
                case vm.UserTypes.MASTER:

                    break;
                default:
                    break;
            }


        }



    }

})();