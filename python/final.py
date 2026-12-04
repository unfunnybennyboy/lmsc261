import customtkinter as tk
import time
import pygame 


root = tk.CTk()
root.geometry("600x400")

# #music 
# pygame.mixer.init()
# pygame.mixer.music.load("medievalmusic.mp3")
# pygame.mixer.music.play()
# while pygame.mixer.music.get_busy() :
#     time.sleep(1)

def keydown(e):
    global start_time, current_time, press_count

    if (e.char == 'j'):
        print('pressed!')

        if (start_time == None):
            start_time = time.time()
            print('I pressed J for the first time')
            print(f'first time was: {start_time}')

        else: 
            current_time = time.time()
            press_count += 1
            print(f'my press count is: {press_count}')
            print(f'my press time is: {current_time}')
    
    if start_time is None :
        start_time = time.time()

    elif time.time() - start_time < max_time:
        press_count += 1

        

root.bind("<KeyPress>", keydown)



#button
def start_game() :
    global start_time, press_count, keydown
    max_time = 5    
    start_time = None
    current_time = None
    press_count = 0

button = tk.CTkButton(root, text = "Test your might; mash J as many times as possible under the time limit", command = start_game)


def end_game():
    print("Time's up!")
    print("Your score was : ", press_count)
    
    if press_count <= 20 :
        print("You weakling")
    
    else :
        print ("WOW - you are really strong")


entry = tk.CTkEntry(root)
entry.pack()
button.pack()

root.mainloop()


#if timing difference between start time and current time is < x, return 