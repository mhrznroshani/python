import random
from words import words
import string

def get_valid_word(words):
    word=random.choice(words)
    while '-' in word or ' ' in word:
        word= random.choice(words)
    return word

def hangman():
    word= get_valid_word(words)
    word_letters = set(word) #letters in the word
    alphabet = set(string.ascii_uppercase)
    used_letters = set() #guessed letters 
    lives=6
    
    while len(word_letters) > 0 and lives!=0:
        print('Lives left: ',lives, 'Used letters: ',' '.join(used_letters))
        
        word_list= [letter if letter in used_letters else '_' for letter in word]
        print('Current word: ', ' '.join(word_list))
        user_letter=input('Guess a letter: ').upper()
        if user_letter in alphabet - used_letters:
            used_letters.add(user_letter)
            if user_letter in word_letters:
                word_letters.remove(user_letter)
            else:
                lives=lives-1
                print('Letter is not in the word')
        
        elif user_letter in used_letters:
            return 'Invalid guess: already guessed!'
        else:
            return 'Invalid character!' 
    if lives==0:
        print('You died! Game over!! The word was', word)
    else:
        print('You have guessed the word', word, '!!!')
            

hangman()
     