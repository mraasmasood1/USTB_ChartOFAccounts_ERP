(function() {
    'use strict';

    angular
        .module('app.core')
        .filter('formatTime', formatTime);

    /** @ngInject */
    function formatTime($filter) {
        return function(time, format) {
            if (time != null) {
                var parts = time.split(':');
                var date = new Date(0, 0, 0, parts[0], parts[1], parts[2]);
                return $filter('date')(date, format || 'h:mm a');
            }

        };
    }

})();