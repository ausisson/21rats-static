

const FORM_CLASS = ".form-stuff"

const FORM_TEMPLATE =  `
		<form>
			<input class="video-input" placeholder="put your video link here" />
			<input class="explain-input" placeholder="but you gotta tell my why you win" />
		</form>
	`;
	
const DEFAULT_HTML = "";


const submitButtonPress = () => {
	const formEl = document.querySelector(FORM_CLASS);
	console.log(FORM_TEMPLATE)
	formEl.innerHTML = FORM_TEMPLATE;
}

const closeSubmissionMenu = () => {
	const formEl = document.querySelector(FORM_CLASS);
	formEl.innerHTML = DEFAULT_HTML;
}

document.cookie("fompagebeenopened: true");