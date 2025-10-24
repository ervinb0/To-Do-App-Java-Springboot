{-# LANGUAGE OverloadedStrings #-}

module Todo
  ( Todo(..)
  , Priority(..)
  , parseDate
  , parsePriority
  , filterByStatusString
  , filterByPriority
  , uniqueFolders       
  , filterByFolder
  , isOverdue           
  , isDueSoon                 
  ) where

import Data.Time
import Data.Time.Format
import Data.Text (Text)
import qualified Data.Text as T
import qualified Data.Set as Set

-- | Priority levels for a Todo item.
data Priority = High | Medium | Low deriving (Show, Eq)

-- | Data type representing a Todo item.
data Todo = Todo
  { todoId      :: Int
  , title       :: String
  , description :: String
  , date        :: Day
  , folder      :: String
  , completed   :: Bool
  , priority    :: Maybe Priority
  } deriving (Show, Eq)

-- | Parses a date string in YYYY-MM-DD format into a Day.
parseDate :: String -> Maybe Day
parseDate = parseTimeM True defaultTimeLocale "%Y-%m-%d"

-- | Filters a list of todos based on a status string.
filterByStatusString :: [Todo] -> String -> [Todo]
filterByStatusString todos statusStr =
  case map toLower statusStr of
    "completed"  -> filter completed todos
    "incomplete" -> filter (not . completed) todos
    _            -> todos
  where
    toLower c
      | 'A' <= c && c <= 'Z' = toEnum (fromEnum c + 32)
      | otherwise            = c

-- | Filters todos by priority.
filterByPriority :: [Todo] -> Maybe Priority -> [Todo]
filterByPriority todos p = filter (\todo -> priority todo == p) todos

-- | Parses a string into a Priority level.
parsePriority :: String -> Maybe Priority
parsePriority s =
  case map toLower s of
    "high"   -> Just High
    "medium" -> Just Medium
    "low"    -> Just Low
    _        -> Nothing
  where
    toLower c
      | 'A' <= c && c <= 'Z' = toEnum (fromEnum c + 32)
      | otherwise            = c

-- | Unique, non-empty folder names (order-preserving) from Todo list.
uniqueFolders :: [Todo] -> [String]
uniqueFolders todos = ordNub $ filter (not . null) $ map folder todos
  where
    ordNub :: (Ord a) => [a] -> [a]
    ordNub = go Set.empty
      where
        go _    [] = []
        go seen (x:xs)
          | x `Set.member` seen = go seen xs
          | otherwise           = x : go (Set.insert x seen) xs

-- | Filter Todos by folder. Nothing means no filtering (all).
filterByFolder :: Maybe String -> [Todo] -> [Todo]
filterByFolder Nothing = id
filterByFolder (Just f) = filter (\todo -> folder todo == f)

-- | Check if a Todo is overdue (date before today, and not completed)
isOverdue :: Day -> Todo -> Bool
isOverdue today todo =
  not (completed todo) && date todo < today

-- | Check if a Todo is due soon (within 2 days from today, and not completed)
isDueSoon :: Day -> Todo -> Bool
isDueSoon today todo =
  not (completed todo) &&
  let daysDiff = diffDays (date todo) today
  in daysDiff >= 0 && daysDiff <= 2