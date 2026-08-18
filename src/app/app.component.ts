import { Component } from '@angular/core';
interface Question {
  question: string;
  options: string[];
  correct: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  currentPage = 1;

  clickCount = 0;
  requiredClicks = 1;

  buttonX = 50; 
  buttonY = 50;

  currentQuestion = 0;
  score = 0;

  crushAttempts = 0;

showCrushDialog = false;

crushDialogTitle = '';

crushDialogMessage = '';

crushDialogFinal = false;
  
  showToastDialog = false;
toastMessage = '';
toastType: 'yes' | 'no' = 'no';

 questions = [
  {
    question: "Are you the world's handsome person?",
    yesToast: "Obviously! 😎 I knew you would agree! ❤️",
    noToast: "What?! Don't lie! 😏 I know you're handsome!"
  },
  {
    question: "Do you know you are a secret crush of someone?",
    yesToast: "Oooooh! 👀 So you already knew! ❤️",
    noToast: "Hmm... Someone is definitely hiding their feelings! 😏"
  },
  {
    question: "Do you feel like a lover boy?",
    yesToast: "Awww! ❤️ Look who's finally admitting it! 😍",
    noToast: "Come on lover boy... We both know the answer! 😂❤️"
  }
];


selectAnswer(answer: 'yes' | 'no') {

  const current = this.questions[this.currentQuestion];

  this.toastType = answer;

  if (answer === 'yes') {
    this.toastMessage = current.yesToast;
  } else {
    this.toastMessage = current.noToast;
  }

  this.showToastDialog = true;
}

  photos = [
    'assets/photos/photo1.jpeg',
    'assets/photos/photo6.jpeg',
    'assets/photos/photo3.jpeg',
    'assets/photos/photo4.jpeg',
    'assets/photos/photo5.jpeg',
    'assets/photos/photo2.jpeg',
  ];

  moveButton(): void {
    this.clickCount++;

    if (this.clickCount >= this.requiredClicks) {
      setTimeout(() => {
        this.currentPage = 2;
      }, 500);

      return;
    }

    this.buttonX = Math.floor(Math.random() * 80) + 10;
    this.buttonY = Math.floor(Math.random() * 70) + 15;
  }


  goToFinal(): void {
    this.currentPage = 5;
  }

  restart(): void {
    this.currentPage = 1;
    this.clickCount = 0;
    this.currentQuestion = 0;
    this.score = 0;
    this.buttonX = 50;
    this.buttonY = 50;
    this.crushAttempts = 0;
this.showCrushDialog = false;
this.crushDialogFinal = false;
this.crushDialogTitle = '';
this.crushDialogMessage = '';
  }
  showToast(message: string) {

  const toast = document.createElement('div');

  toast.className = 'custom-toast';
  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  setTimeout(() => {

    toast.classList.remove('show');

    setTimeout(() => {
      toast.remove();
    }, 300);

  }, 1500);
}
closeToast() {
  this.showToastDialog = false;
  if (this.toastType === 'yes') {

    if (this.currentQuestion < this.questions.length - 1) {

      this.currentQuestion++;

    } else {

      this.currentQuestion = 0;
      this.currentPage = 3;
      setTimeout(() => {
        this.showToast(
          '🎉 You answered all the questions!'
        );
      }, 200);
    }
  }
}


submitCrush(answer: string): void {

  const value = answer.trim();

  // Don't count an empty submission
  if (!value) {

    this.crushDialogFinal = false;

    this.crushDialogTitle = 'Nice try 😏';

    this.crushDialogMessage =
      'I know your are smart but... still have to try harder! 👀';

    this.showCrushDialog = true;

    return;
  }


  this.crushAttempts++;


  // FIRST TRY
  if (this.crushAttempts === 1) {

    this.crushDialogFinal = false;

    this.crushDialogTitle =
      'Hmmmm... 😏';

    this.crushDialogMessage =
      "I don't think that's the right answer. Try again... 👀";

    this.showCrushDialog = true;

    return;
  }


  // SECOND TRY
  if (this.crushAttempts === 2) {

    this.crushDialogFinal = false;

    this.crushDialogTitle =
      'Still wrong! 😂';

    this.crushDialogMessage =
      "Come on... I know you're hiding something. Think carefully! ❤️";

    this.showCrushDialog = true;

    return;
  }


  // THIRD TRY
  this.crushDialogFinal = true;

  this.crushDialogTitle =
    'Okay okay... I give up! 😂❤️';

  this.crushDialogMessage =
    "Keep your secret with you. I'll stop asking... for now. 😏 Let's continue!";

  this.showCrushDialog = true;
}

closeCrushDialog(): void {

  this.showCrushDialog = false;


  // After the final dialog,
  // continue to the memories page.
  if (this.crushDialogFinal) {

    this.crushDialogFinal = false;

    this.currentPage = 4;
  }
}

}
