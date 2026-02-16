(function() {
    'use strict';

    angular
        .module('app.core')
        .factory('Dialog', Dialog);

    /** @ngInject */
    function Dialog($mdDialog) {
        return {


            /*
             * 
             * SHOW CONFIRM DIALOG
             * 
             */

            confirm: function(message, conformFunc) {
                var confirm = $mdDialog.confirm()
                    // .textContent('One item selected')
                    .title(message)
                    .ariaLabel('Lucky day')
                    .ok('yes')
                    .cancel('Cancel');

                $mdDialog.show(confirm).then(function() {
                    conformFunc(true);
                }, function() {
                    conformFunc(false);
                });
            },


            /*
             * 
             * SHOW CONFIRM DIALOG WITH TITLE
             * 
             */

            confirmTitle: function(message, conformFunc) {
                var confirm = $mdDialog.confirm()
                    .textContent(message)
                    // .title(title)
                    .ariaLabel('Lucky day')
                    .ok('yes')
                    .cancel('Cancel');

                $mdDialog.show(confirm).then(function() {
                    conformFunc(true);
                }, function() {
                    conformFunc(false);
                });
            },


            /*
             * 
             * SHOW CONFIRM DIALOG  TITLE AND MESSAGE
             * 
             */

            confirmTitleMessage: function(title,message, conformFunc) {
                var confirm = $mdDialog.confirm()
                    .textContent(message)
                    .title(title)
                    .ariaLabel('Lucky day')
                    .ok('yes')
                    .cancel('Cancel');

                $mdDialog.show(confirm).then(function() {
                    conformFunc(true);
                }, function() {
                    conformFunc(false);
                });
            },

            /*
             * 
             * SHOW MESSAGE DIALOG
             * 
             */

            ok: function(message) {
                $mdDialog.show(
                    $mdDialog.alert()
                    .parent(angular.element(document.querySelector('#popupContainer')))
                    .clickOutsideToClose(true)
                    // .title('This is an alert title')
                    .textContent(message)
                    .ariaLabel('Alert Dialog Demo')
                    .ok('ok')
                    // .targetEvent(ev)
                );
            },
            
            /*
             * 
             * SHOW MESSAGE DIALOG
             * 
             */

            info: function(content) {
             
              $mdDialog.show({
                controller: "InfoDialogController as vm",
                template: "<div><button style=\"padding:5px;background-color:green;color:white\"  ng-click=\"vm.print()\">Print Challan<button><button  class=\"md-raised\" style=\"padding:5px;background-color:red;color:white\" ng-click=\"vm.close()\">Close</button></div>" + content ,
                parent: angular.element(document.body),
                // targetEvent: ev,
                clickOutsideToClose:true,
                fullscreen: false, // Only for -xs, -sm breakpoints.
                locals:{
                    content:content
                }
              })
              .then(function(answer) {
                $scope.status = 'You said the information was "' + answer + '".';
              }, function() {
                $scope.status = 'You cancelled the dialog.';
              });
            }

    




        }


    }
}());