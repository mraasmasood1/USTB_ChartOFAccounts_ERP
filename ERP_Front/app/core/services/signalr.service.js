(function() {
    'use strict';

    angular
        .module('app.core')
        .factory('edHub', edHub);

    /** @ngInject */
    function edHub($window, Notification, api) {
        return {

            /*
             * 
             * GET EDHUB CONNECTION
             * 
             */

            getEdHubConnection: function() {

                if (typeof edHub == "undefined") {

                    //IT WILL CALL OnCnnected FUNCTION OF API
                    $.connection.hub.url = api.signalr;

                    var edHub = $.connection.edHub;
                }

                return edHub;
            },

            /*
             * 
             * DECLARE edHub Functions (FOR GENERAL NOTIFICATION)
             * 
             */

            DeclareEdHubFunction: function(edHub) {

                edHub.client.notification = function(notificationType, NotificationMessage) {

                    switch (notificationType) {
                        case 'success':
                            Notification.success({ message: NotificationMessage });
                            break;

                        case 'error':
                            Notification.error({ message: NotificationMessage });
                            break;

                        case 'warning':
                            Notification.warning({ message: NotificationMessage });
                            break;

                        case 'info':
                            Notification.info({ message: NotificationMessage });
                            break;

                        default:
                            return null;
                    }
                }

                edHub.client.userNotification = function(ImgURl, NotificationMessage) {
                    Notification.info({ message: '<img src="' + api.baseUrl + ImgURl + '" class="avatar" />' + NotificationMessage, positionY: 'bottom', positionX: 'left' });
                }

            },

            /*
             * 
             * START edHub 
             *
             */

            startEdhub: function(hub, callback) {

                $.connection.hub.start().done(function(ev) {
                    hub.server.hello();
                    callback(true, null);

                }).fail(function(err) {

                    callback(false, err);

                });

            },

            /*
             * 
             * GET CONNECTIONID
             * 
             */

            getConnectionID: function() {
                return $.connection.hub.id;
            },

        }


    }
}());