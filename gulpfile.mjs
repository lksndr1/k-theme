import { src, dest, watch, parallel } from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import concat from 'gulp-concat';
import terser from 'gulp-terser';
import autoprefixer from 'gulp-autoprefixer';
import imagemin from 'gulp-imagemin';
import newer from 'gulp-newer';
import sourcemaps from 'gulp-sourcemaps';

const sass = gulpSass(dartSass);

export function images() {
    return src('src/images/**/*')
        .pipe(newer('assets/images'))
        .pipe(imagemin())
        .pipe(dest('assets/images'));
}

export function styles() {
    return src('src/styles/main.scss')
        .pipe(sourcemaps.init())
        .pipe(autoprefixer())
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(sourcemaps.write('.'))
        .pipe(dest('assets/styles'));
}

export function stylesTemplates() {
    return src('src/styles/template-styles/**/*.scss')
        .pipe(sourcemaps.init())
        .pipe(autoprefixer())
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(sourcemaps.write('.'))
        .pipe(dest('assets/styles/template-styles'));
}

export function scripts() {
    return src('src/scripts/**/*.js')
        .pipe(sourcemaps.init())
        .pipe(concat('main.js'))
        .pipe(terser())
        .pipe(sourcemaps.write('.'))
        .pipe(dest('assets/scripts'));
}

export function scriptsTemplates() {
    return src('src/scripts/template-scripts/**/*.js')
        .pipe(sourcemaps.init())
        .pipe(terser())
        .pipe(sourcemaps.write('.'))
        .pipe(dest('assets/scripts/template-scripts'));
}

export function watching() {
    watch('src/styles/**/*.scss', styles);
    watch('src/styles/template-styles/**/*.scss', stylesTemplates);
    watch('src/images/**/*', images);
    watch('src/scripts/**/*.js', scripts);
    watch('src/scripts/template-scripts/**/*.js', scriptsTemplates);
}

export const defaultTask = parallel(styles, stylesTemplates, images, scripts, scriptsTemplates, watching);
export default defaultTask;
