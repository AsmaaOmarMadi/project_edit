import gulp from "gulp";
import shell from "gulp-shell";

gulp.task("parcel", shell.task(["parcel src/index.html --dist-dir dist"]));

gulp.task("test", shell.task(["npx mocha test/**/*.js"]));

gulp.task("default", gulp.series("parcel"));
