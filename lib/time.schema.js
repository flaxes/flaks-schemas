const { stringSchema } = require('./helpers-schemas');

module.exports = stringSchema
    .custom((val, helpers) => {
        if (typeof val !== 'string') return helpers.message({ NOT_STRING: 'Not a string' });

        const parts = val.split(':');

        const hours = ~~parts[0];
        const minutes = ~~parts[1];
        const seconds = ~~parts[2];

        if (hours < 0 || hours > 23) {
            return helpers.error('string.hours');
        }

        if (minutes < 0 || minutes > 59) {
            return helpers.error('string.minutes');
        }

        // Seconds are optional
        if (seconds && seconds > 59) {
            return helpers.error('string.seconds');
        }

        const filtered = [hours, minutes, seconds || 0].map((item) => {
            let str = item.toString();
            if (str.length === 1) str = `0${str}`;

            return str;
        });

        return filtered.join(':');
    })
    .messages({
        'string.hours': 'hours should be less or equal 23',
        'string.minutes': 'minutes should be less or equal 59',
        'string.seconds': 'seconds should be less or equal 59',
    });
