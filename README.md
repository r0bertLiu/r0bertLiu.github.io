# r0bertLiu|Portfolio

This project build by React and react-boostrap library which host by github page at https://r0bertliu.github.io/

The implemented features include: Dark mode, Responsive layout, Scroll Navigation, Css animated text.

## quick start

1. install node
2. npm install
3. checkout to dev branch
4. run `npm start`

## Github.io instruction

github.io static page is hold under gh-page branch. 
simply run `npm run deploy` to deployment the build. It will automatically published the build on gh-page based on `package.json`

## Adding a separate page

Everything in `public/` is copied as is into the build, so a page at
`https://r0bertliu.github.io/riceey/` is just `public/riceey/index.html`.
To add another one, make a new folder with an `index.html` in it.

- URLs are case sensitive; prefer lowercase folder names.
- Do not name a folder `static` or `img` (used by the portfolio), or the same as another repo that has GitHub Pages enabled.
- For local dev, open `http://localhost:3000/riceey/`.

### Riceey

`public/riceey/` holds the Riceey app's pages, plain HTML in English and Chinese (switch at the top right, or `?lang=zh`):

- `/riceey/`: product and support page
- `/riceey/privacy/`: privacy policy. The app links to this exact URL, so don't move it.
- `/riceey/licenses/`: open source acknowledgements

Screenshots in `assets/screens/` are resized copies of the Riceey repo's framed App Store screenshots.

## React-app instruction

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.<br />
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

