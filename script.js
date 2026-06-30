function CreateBoard()
{
    let x_score=0;
    let y_score=0;
    let tie_score=0;

    let x_choice =[];
    let y_choice = [];

    let win_status = 0;

    const x_icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M504.6 148.5C515.9 134.9 514.1 114.7 500.5 103.4C486.9 92.1 466.7 93.9 455.4 107.5L320 270L184.6 107.5C173.3 93.9 153.1 92.1 139.5 103.4C125.9 114.7 124.1 134.9 135.4 148.5L278.3 320L135.4 491.5C124.1 505.1 125.9 525.3 139.5 536.6C153.1 547.9 173.3 546.1 184.6 532.5L320 370L455.4 532.5C466.7 546.1 486.9 547.9 500.5 536.6C514.1 525.3 515.9 505.1 504.6 491.5L361.7 320L504.6 148.5z"/></svg>`
    const y_icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 160C231.6 160 160 231.6 160 320C160 408.4 231.6 480 320 480C408.4 480 480 408.4 480 320C480 231.6 408.4 160 320 160zM544 320C544 443.7 443.7 544 320 544C196.3 544 96 443.7 96 320C96 196.3 196.3 96 320 96C443.7 96 544 196.3 544 320z"/></svg>`

    let count=0;
    //getters
    function get_x_score(){
        return x_score;
    }
    function get_y_score(){
        return y_score;
    }
    function get_tie_score(){
        return tie_score;
    }

    //winconditon
    function check_win(player_choice){
        const win_condtion = [
            [1, 2, 3], // rows
            [4, 5, 6],
            [7, 8, 9],

            [1, 4, 7], // columns
            [2, 5, 8],
            [3, 6, 9],

            [1, 5, 9], // diagonals
            [3, 5, 7]

                ]

        for ( let ele of win_condtion)
        {
            let flag=0;
            for (let x of ele )
            {
                if (!player_choice.includes(x)) flag=1;
            }
            if (flag==0) {
                return true;
            }
        }
        return false;
    }

    function play_game(choice)
    {
        const chance = document.querySelector("#chance");
        if (count<9){
            if (count % 2 == 0) {

                x_choice.push(choice);
                console.log("X:", x_choice);

                if (check_win(x_choice)) {
                    console.log("X won");
                    win_status=1;
                    console.log(win_status)
                    x_score++;
                    chance.textContent="X won!";
                }
            } else {
                y_choice.push(choice);
                console.log("Y:", y_choice);

                if (check_win(y_choice)) {
                    console.log("Y won");
                    win_status=1;
                    console.log(win_status)
                    chance.textContent="Y won!"
                    y_score++;
                }
            }
            if (count==8){
                tie_score++;
                chance.textContent="tie!"
            }
            count++;
        }
    }

    function display(){
        const chance = document.querySelector("#chance");
        if (count%2==0 && win_status==0 && count<8)
        {
            chance.textContent = "Player X's turn";
        }
        else if (win_status==0 && count<8){
            chance.textContent = "Player O's turn"
        }
        const x =  document.querySelector("#x_score")
        const tie =  document.querySelector("#tie_score")
        const y =  document.querySelector("#y_score")

        x.textContent = x_score;
        y.textContent = y_score;
        tie.textContent = tie_score;
    }
    function total_game(){
        display();
        const board = document.querySelector(".board");
        board.addEventListener('click',function(e){
            console.log("winstatus: "+win_status);
            if (e.target.className == 'tiles' && e.target.dataset.fill=='no' && win_status==0)
            {
                
                const tile =e.target;
                tile.dataset.fill='yes';
                console.log(tile.id+"is clicked")
                if (count%2==0)
                {
                    tile.innerHTML = x_icon;
                }
                else{
                    tile.innerHTML = y_icon;
                }
                let num = Number(tile.id);
                console.log(num);
                play_game(num);
                display();
            }
        })
        const button = document.querySelector('button');
        button.addEventListener('click',function(e){
            console.log("button clicked")
            if (e.target.className== 'restart')
            {
                win_status=0;
                count=0;
                x_choice=[];
                y_choice=[];
                const tiles = document.querySelectorAll('.tiles');
                for (let tile of tiles)
                {
                    tile.dataset.fill='no';
                    tile.innerHTML='';
                }
                display();
            }
        })
        
    }

    return {get_x_score,get_y_score,get_tie_score,total_game};
}

let board = CreateBoard();
board.total_game();

