'use strict';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';

const feed = document.querySelector('.feed');
const buttons = document.querySelectorAll('button[data-view]');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    const view = btn.dataset.view;
    btn.classList.add('active');
    feed.classList.remove('feed--rows', 'feed--tiles');
    feed.classList.add(view);
  })
})


let fromDate = null;
let toDate = null;

const customLocale = {
    firstDayOfWeek: 0,

    weekdays: {
        shorthand: [
            'Su',
            'Mo',
            'Tu',
            'We',
            'Th',
            'Fr',
            'Sa'
        ],

        longhand: [
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday'
        ]
    }
};

function highlightSundays(instance) {
    instance.days.childNodes.forEach(day => {
        if (
            day.classList.contains('prevMonthDay') ||
            day.classList.contains('nextMonthDay')
        ) {
            return;
        }
        if (day.dateObj?.getDay() === 0) {
            day.classList.add('is-sunday');
        }
    });
}

const datepickerOptions = {
    dateFormat: 'd-m-Y',
    disableMobile: true,
    locale: customLocale,
    onReady(_, __, instance) {
        highlightSundays(instance);
    },
    onMonthChange(_, __, instance) {
        highlightSundays(instance);
    },
    onYearChange(_, __, instance) {
        highlightSundays(instance);
    }
};

function createDatepicker(selector, callback) {
    return flatpickr(selector, {
        ...datepickerOptions,
        onChange: dates => {
            callback(dates[0] || null);
        }
    });
}

const fromPicker = createDatepicker(
    '#from',
    date => fromDate = date
);

const toPicker = createDatepicker(
    '#to',
    date => toDate = date
);

document.querySelectorAll('.profile__filters--field-clear').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    if (target === 'from') {
      fromPicker.clear();
      fromDate = null;
    }
    
    if (target === 'to') {
      toPicker.clear();
      toDate = null;
    }
  });
});