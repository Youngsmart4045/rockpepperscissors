    let score = JSON.parse(localStorage.getItem('score')) || {
            wins : 0,
            losses : 0,
            ties : 0,
        };

        updateScoreElement();
    /*
    if (score === null) {
        score = {
            wins : 0,
            losses : 0,
            ties : 0,
        };
    }

    // if (!score) {
    //     score = {
    //         wins : 0,
    //         losses : 0,
    //         ties : 0,
    //     };
    // }
    */

    function playerGame(playerMove) {
        const computerMove = pickComputerMove();

        let result = '';

        if (playerMove === 'Scissors'){
            if (computerMove === 'rock') {
                result = 'You loss.';
            }else if(computerMove === 'Paper'){
                result = 'You win.';
            }else if(computerMove === 'Scissors'){
                result = 'Tie.';
            }
            
        } else if(playerMove === 'paper') {
            if (computerMove === 'rock') {
                result = 'You win.';
            }else if(computerMove === 'Paper'){
                result = 'Tie.';
            }else if(computerMove === 'Scissors'){
                result = 'You loss.';
            }

        } else if (playerMove === 'rock'){
            if (computerMove === 'rock') {
                result = 'Tie.';
            }else if(computerMove === 'Paper'){
                result = 'You loss.';
            }else if(computerMove === 'Scissors'){
                result = 'You win.';
            }
        }

        if (result === 'You win.') {
            // score.win += 1;
            score.wins = score.wins + 1;
        } else if (result === 'You loss.'){
            score.losses = score.losses +1;
        } else if (result === 'Tie.') {
            score.ties = score.ties + 1;
        }
        
        localStorage.setItem('score', JSON.stringify(score));

        document.querySelector('.js-result').innerHTML = result;

        document.querySelector('.js-moves').innerHTML = `You picked <img  src="image/${playerMove}-emoji.png" alt="" class="image-button">
            Computer picked <img src="image/${computerMove}-emoji.png" alt="" class="image-button">`;

        updateScoreElement();

    }

    function updateScoreElement() {
        document.querySelector('.js-score').innerHTML = ` Wins : ${score.wins}, Losses : ${score.losses}, Ties : ${score.ties}`;
    }

    function pickComputerMove() {
        const randomNuber = Math.random();

        let computerMove = '';

        if (randomNuber >= 0 && randomNuber < 1/3) {
            computerMove = 'rock';
        }else if (randomNuber >= 1/3 && randomNuber < 2/3){
            computerMove = 'Paper';
        }else if (randomNuber >= 2/3 && randomNuber < 1){
            computerMove = 'Scissors';
        }

        return computerMove;
    }