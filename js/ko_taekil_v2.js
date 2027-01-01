(function() {
  "use strict";
  if (window.KSajuTaekil) return;
  var ROOT_ID = "ksaju-taekil";
  var IMG_BASE = "img/";
  var MIN_YM = 2e3 * 12, MAX_YM = 2050 * 12 + 11;
  var WK = "일월화수목금토";
  var TYPES = [{ k: "move", n: "이사" }, { k: "wed", n: "결혼" }, { k: "open", n: "개업" }];
  var ZH = "子丑寅卯辰巳午未申酉戌亥", ZK = "자축인묘진사오미신유술해";
  var CH = [["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"]];
  var TAB = { "1914": [[1, "1914-01-26", 30], [2, "1914-02-25", 30], [3, "1914-03-27", 29], [4, "1914-04-25", 30], [5, "1914-05-25", 30], [-5, "1914-06-24", 29], [6, "1914-07-23", 29], [7, "1914-08-21", 30], [8, "1914-09-20", 29], [9, "1914-10-19", 30], [10, "1914-11-18", 29], [11, "1914-12-17", 29], [12, "1915-01-15", 30]], "1915": [[1, "1915-02-14", 30], [2, "1915-03-16", 29], [3, "1915-04-14", 30], [4, "1915-05-14", 30], [5, "1915-06-13", 29], [6, "1915-07-12", 30], [7, "1915-08-11", 29], [8, "1915-09-09", 30], [9, "1915-10-09", 29], [10, "1915-11-07", 30], [11, "1915-12-07", 29], [12, "1916-01-05", 30]], "1916": [[1, "1916-02-04", 29], [2, "1916-03-04", 30], [3, "1916-04-03", 29], [4, "1916-05-02", 30], [5, "1916-06-01", 29], [6, "1916-06-30", 30], [7, "1916-07-30", 30], [8, "1916-08-29", 29], [9, "1916-09-27", 30], [10, "1916-10-27", 29], [11, "1916-11-25", 30], [12, "1916-12-25", 29]], "1918": [[1, "1918-02-11", 30], [2, "1918-03-13", 29], [3, "1918-04-11", 29], [4, "1918-05-10", 30], [5, "1918-06-09", 29], [6, "1918-07-08", 30], [7, "1918-08-07", 29], [8, "1918-09-05", 30], [9, "1918-10-05", 30], [10, "1918-11-04", 30], [11, "1918-12-04", 29], [12, "1919-01-02", 30]], "1919": [[1, "1919-02-01", 29], [2, "1919-03-02", 30], [3, "1919-04-01", 29], [4, "1919-04-30", 29], [5, "1919-05-29", 30], [6, "1919-06-28", 29], [7, "1919-07-27", 30], [-7, "1919-08-26", 29], [8, "1919-09-24", 30], [9, "1919-10-24", 30], [10, "1919-11-23", 29], [11, "1919-12-22", 30], [12, "1920-01-21", 30]], "1920": [[1, "1920-02-20", 29], [2, "1920-03-20", 30], [3, "1920-04-19", 29], [4, "1920-05-18", 29], [5, "1920-06-16", 30], [6, "1920-07-16", 29], [7, "1920-08-14", 29], [8, "1920-09-12", 30], [9, "1920-10-12", 30], [10, "1920-11-11", 29], [11, "1920-12-10", 30], [12, "1921-01-09", 30]], "1923": [[1, "1923-02-16", 29], [2, "1923-03-17", 30], [3, "1923-04-16", 30], [4, "1923-05-16", 29], [5, "1923-06-14", 30], [6, "1923-07-14", 29], [7, "1923-08-12", 30], [8, "1923-09-11", 29], [9, "1923-10-10", 30], [10, "1923-11-09", 29], [11, "1923-12-08", 29], [12, "1924-01-06", 30]], "1924": [[1, "1924-02-05", 30], [2, "1924-03-06", 29], [3, "1924-04-04", 30], [4, "1924-05-04", 29], [5, "1924-06-02", 30], [6, "1924-07-02", 30], [7, "1924-08-01", 29], [8, "1924-08-30", 30], [9, "1924-09-29", 29], [10, "1924-10-28", 30], [11, "1924-11-27", 29], [12, "1924-12-26", 29]], "1925": [[1, "1925-01-24", 30], [2, "1925-02-23", 29], [3, "1925-03-24", 30], [4, "1925-04-23", 30], [-4, "1925-05-23", 29], [5, "1925-06-21", 30], [6, "1925-07-21", 29], [7, "1925-08-19", 30], [8, "1925-09-18", 30], [9, "1925-10-18", 29], [10, "1925-11-16", 30], [11, "1925-12-16", 29], [12, "1926-01-14", 30]], "1927": [[1, "1927-02-02", 30], [2, "1927-03-04", 29], [3, "1927-04-02", 29], [4, "1927-05-01", 30], [5, "1927-05-31", 29], [6, "1927-06-29", 30], [7, "1927-07-29", 29], [8, "1927-08-27", 30], [9, "1927-09-26", 30], [10, "1927-10-26", 29], [11, "1927-11-24", 30], [12, "1927-12-24", 30]], "1928": [[1, "1928-01-23", 29], [2, "1928-02-21", 30], [-2, "1928-03-22", 29], [3, "1928-04-20", 29], [4, "1928-05-19", 30], [5, "1928-06-18", 29], [6, "1928-07-17", 29], [7, "1928-08-15", 30], [8, "1928-09-14", 30], [9, "1928-10-14", 29], [10, "1928-11-12", 30], [11, "1928-12-12", 30], [12, "1929-01-11", 30]], "1931": [[1, "1931-02-17", 30], [2, "1931-03-19", 30], [3, "1931-04-18", 30], [4, "1931-05-18", 29], [5, "1931-06-16", 29], [6, "1931-07-15", 30], [7, "1931-08-14", 29], [8, "1931-09-12", 29], [9, "1931-10-11", 30], [10, "1931-11-10", 29], [11, "1931-12-09", 30], [12, "1932-01-08", 29]], "1934": [[1, "1934-02-14", 29], [2, "1934-03-15", 30], [3, "1934-04-14", 29], [4, "1934-05-13", 30], [5, "1934-06-12", 30], [6, "1934-07-12", 29], [7, "1934-08-10", 30], [8, "1934-09-09", 30], [9, "1934-10-09", 29], [10, "1934-11-07", 30], [11, "1934-12-07", 29], [12, "1935-01-05", 30]], "1936": [[1, "1936-01-24", 30], [2, "1936-02-23", 29], [3, "1936-03-23", 29], [-3, "1936-04-21", 30], [4, "1936-05-21", 29], [5, "1936-06-19", 30], [6, "1936-07-19", 29], [7, "1936-08-17", 30], [8, "1936-09-16", 29], [9, "1936-10-15", 30], [10, "1936-11-14", 30], [11, "1936-12-14", 30], [12, "1937-01-13", 29]], "1942": [[1, "1942-02-15", 30], [2, "1942-03-17", 29], [3, "1942-04-15", 30], [4, "1942-05-15", 30], [5, "1942-06-14", 29], [6, "1942-07-13", 30], [7, "1942-08-12", 30], [8, "1942-09-11", 29], [9, "1942-10-10", 30], [10, "1942-11-09", 29], [11, "1942-12-08", 29], [12, "1943-01-06", 30]], "1943": [[1, "1943-02-05", 29], [2, "1943-03-06", 30], [3, "1943-04-05", 29], [4, "1943-05-04", 30], [5, "1943-06-03", 29], [6, "1943-07-02", 30], [7, "1943-08-01", 30], [8, "1943-08-31", 29], [9, "1943-09-29", 30], [10, "1943-10-29", 30], [11, "1943-11-28", 29], [12, "1943-12-27", 30]], "1944": [[1, "1944-01-26", 29], [2, "1944-02-24", 29], [3, "1944-03-24", 30], [4, "1944-04-23", 29], [-4, "1944-05-22", 30], [5, "1944-06-21", 29], [6, "1944-07-20", 30], [7, "1944-08-19", 29], [8, "1944-09-17", 30], [9, "1944-10-17", 30], [10, "1944-11-16", 29], [11, "1944-12-15", 30], [12, "1945-01-14", 30]], "1949": [[1, "1949-01-29", 30], [2, "1949-02-28", 30], [3, "1949-03-30", 29], [4, "1949-04-28", 30], [5, "1949-05-28", 29], [6, "1949-06-26", 30], [7, "1949-07-26", 29], [-7, "1949-08-24", 29], [8, "1949-09-22", 30], [9, "1949-10-22", 29], [10, "1949-11-20", 30], [11, "1949-12-20", 29], [12, "1950-01-18", 30]], "1950": [[1, "1950-02-17", 30], [2, "1950-03-19", 29], [3, "1950-04-17", 30], [4, "1950-05-17", 30], [5, "1950-06-16", 29], [6, "1950-07-15", 30], [7, "1950-08-14", 29], [8, "1950-09-12", 29], [9, "1950-10-11", 30], [10, "1950-11-10", 29], [11, "1950-12-09", 30], [12, "1951-01-08", 29]], "1952": [[1, "1952-01-27", 29], [2, "1952-02-25", 30], [3, "1952-03-26", 29], [4, "1952-04-24", 30], [5, "1952-05-24", 29], [-5, "1952-06-22", 30], [6, "1952-07-22", 30], [7, "1952-08-21", 29], [8, "1952-09-19", 30], [9, "1952-10-19", 29], [10, "1952-11-17", 30], [11, "1952-12-17", 29], [12, "1953-01-15", 30]], "1953": [[1, "1953-02-14", 29], [2, "1953-03-15", 30], [3, "1953-04-14", 29], [4, "1953-05-13", 29], [5, "1953-06-11", 30], [6, "1953-07-11", 30], [7, "1953-08-10", 29], [8, "1953-09-08", 30], [9, "1953-10-08", 30], [10, "1953-11-07", 29], [11, "1953-12-06", 30], [12, "1954-01-05", 30]], "1954": [[1, "1954-02-04", 29], [2, "1954-03-05", 29], [3, "1954-04-03", 30], [4, "1954-05-03", 29], [5, "1954-06-01", 29], [6, "1954-06-30", 30], [7, "1954-07-30", 29], [8, "1954-08-28", 30], [9, "1954-09-27", 30], [10, "1954-10-27", 29], [11, "1954-11-25", 30], [12, "1954-12-25", 30]], "1955": [[1, "1955-01-24", 30], [2, "1955-02-23", 29], [3, "1955-03-24", 29], [-3, "1955-04-22", 30], [4, "1955-05-22", 29], [5, "1955-06-20", 29], [6, "1955-07-19", 30], [7, "1955-08-18", 29], [8, "1955-09-16", 30], [9, "1955-10-16", 29], [10, "1955-11-14", 30], [11, "1955-12-14", 30], [12, "1956-01-13", 30]], "1957": [[1, "1957-01-31", 30], [2, "1957-03-02", 29], [3, "1957-03-31", 30], [4, "1957-04-30", 29], [5, "1957-05-29", 30], [6, "1957-06-28", 29], [7, "1957-07-27", 29], [8, "1957-08-25", 30], [-8, "1957-09-24", 29], [9, "1957-10-23", 30], [10, "1957-11-22", 29], [11, "1957-12-21", 30], [12, "1958-01-20", 30]], "1958": [[1, "1958-02-19", 29], [2, "1958-03-20", 30], [3, "1958-04-19", 30], [4, "1958-05-19", 29], [5, "1958-06-17", 30], [6, "1958-07-17", 29], [7, "1958-08-15", 29], [8, "1958-09-13", 30], [9, "1958-10-13", 29], [10, "1958-11-11", 30], [11, "1958-12-11", 29], [12, "1959-01-09", 30]], "1965": [[1, "1965-02-02", 29], [2, "1965-03-03", 30], [3, "1965-04-02", 29], [4, "1965-05-01", 30], [5, "1965-05-31", 29], [6, "1965-06-29", 29], [7, "1965-07-28", 30], [8, "1965-08-27", 29], [9, "1965-09-25", 29], [10, "1965-10-24", 30], [11, "1965-11-23", 30], [12, "1965-12-23", 30]], "1966": [[1, "1966-01-22", 29], [2, "1966-02-20", 30], [3, "1966-03-22", 30], [-3, "1966-04-21", 29], [4, "1966-05-20", 30], [5, "1966-06-19", 29], [6, "1966-07-18", 29], [7, "1966-08-16", 30], [8, "1966-09-15", 29], [9, "1966-10-14", 29], [10, "1966-11-12", 30], [11, "1966-12-12", 30], [12, "1967-01-11", 29]], "1968": [[1, "1968-01-30", 29], [2, "1968-02-28", 30], [3, "1968-03-29", 30], [4, "1968-04-28", 29], [5, "1968-05-27", 30], [6, "1968-06-26", 29], [7, "1968-07-25", 30], [-7, "1968-08-24", 29], [8, "1968-09-22", 30], [9, "1968-10-22", 29], [10, "1968-11-20", 30], [11, "1968-12-20", 29], [12, "1969-01-18", 30]], "1970": [[1, "1970-02-06", 30], [2, "1970-03-08", 29], [3, "1970-04-06", 29], [4, "1970-05-05", 30], [5, "1970-06-04", 30], [6, "1970-07-04", 29], [7, "1970-08-02", 30], [8, "1970-09-01", 29], [9, "1970-09-30", 30], [10, "1970-10-30", 30], [11, "1970-11-29", 29], [12, "1970-12-28", 30]], "1972": [[1, "1972-02-15", 29], [2, "1972-03-15", 30], [3, "1972-04-14", 29], [4, "1972-05-13", 29], [5, "1972-06-11", 30], [6, "1972-07-11", 29], [7, "1972-08-09", 30], [8, "1972-09-08", 29], [9, "1972-10-07", 30], [10, "1972-11-06", 30], [11, "1972-12-06", 30], [12, "1973-01-05", 29]], "1973": [[1, "1973-02-03", 30], [2, "1973-03-05", 29], [3, "1973-04-03", 30], [4, "1973-05-03", 29], [5, "1973-06-01", 29], [6, "1973-06-30", 30], [7, "1973-07-30", 29], [8, "1973-08-28", 29], [9, "1973-09-26", 30], [10, "1973-10-26", 30], [11, "1973-11-25", 30], [12, "1973-12-25", 29]], "1976": [[1, "1976-01-31", 30], [2, "1976-03-01", 30], [3, "1976-03-31", 29], [4, "1976-04-29", 30], [5, "1976-05-29", 29], [6, "1976-06-27", 30], [7, "1976-07-27", 29], [8, "1976-08-25", 30], [-8, "1976-09-24", 29], [9, "1976-10-23", 30], [10, "1976-11-22", 29], [11, "1976-12-21", 29], [12, "1977-01-19", 30]], "1978": [[1, "1978-02-07", 30], [2, "1978-03-09", 30], [3, "1978-04-08", 29], [4, "1978-05-07", 30], [5, "1978-06-06", 29], [6, "1978-07-05", 30], [7, "1978-08-04", 30], [8, "1978-09-03", 29], [9, "1978-10-02", 30], [10, "1978-11-01", 29], [11, "1978-11-30", 30], [12, "1978-12-30", 29]], "1982": [[1, "1982-01-25", 30], [2, "1982-02-24", 29], [3, "1982-03-25", 30], [4, "1982-04-24", 29], [-4, "1982-05-23", 29], [5, "1982-06-21", 30], [6, "1982-07-21", 29], [7, "1982-08-19", 29], [8, "1982-09-17", 30], [9, "1982-10-17", 30], [10, "1982-11-16", 29], [11, "1982-12-15", 30], [12, "1983-01-14", 30]], "1987": [[1, "1987-01-29", 30], [2, "1987-02-28", 29], [3, "1987-03-29", 30], [4, "1987-04-28", 30], [5, "1987-05-28", 29], [6, "1987-06-26", 30], [-6, "1987-07-26", 29], [7, "1987-08-24", 30], [8, "1987-09-23", 30], [9, "1987-10-23", 29], [10, "1987-11-21", 30], [11, "1987-12-21", 29], [12, "1988-01-19", 30]], "1988": [[1, "1988-02-18", 29], [2, "1988-03-18", 29], [3, "1988-04-16", 30], [4, "1988-05-16", 29], [5, "1988-06-14", 30], [6, "1988-07-14", 29], [7, "1988-08-12", 30], [8, "1988-09-11", 30], [9, "1988-10-11", 29], [10, "1988-11-09", 30], [11, "1988-12-09", 30], [12, "1989-01-08", 29]], "1989": [[1, "1989-02-06", 30], [2, "1989-03-08", 29], [3, "1989-04-06", 29], [4, "1989-05-05", 30], [5, "1989-06-04", 29], [6, "1989-07-03", 30], [7, "1989-08-02", 29], [8, "1989-08-31", 30], [9, "1989-09-30", 30], [10, "1989-10-30", 29], [11, "1989-11-28", 30], [12, "1989-12-28", 30]], "1990": [[1, "1990-01-27", 29], [2, "1990-02-25", 30], [3, "1990-03-27", 29], [4, "1990-04-25", 29], [5, "1990-05-24", 30], [-5, "1990-06-23", 29], [6, "1990-07-22", 29], [7, "1990-08-20", 30], [8, "1990-09-19", 30], [9, "1990-10-19", 29], [10, "1990-11-17", 30], [11, "1990-12-17", 30], [12, "1991-01-16", 30]], "1995": [[1, "1995-01-31", 29], [2, "1995-03-01", 30], [3, "1995-03-31", 30], [4, "1995-04-30", 29], [5, "1995-05-29", 30], [6, "1995-06-28", 30], [7, "1995-07-28", 29], [8, "1995-08-26", 30], [-8, "1995-09-25", 29], [9, "1995-10-24", 30], [10, "1995-11-23", 29], [11, "1995-12-22", 29], [12, "1996-01-20", 30]], "1996": [[1, "1996-02-19", 29], [2, "1996-03-19", 30], [3, "1996-04-18", 29], [4, "1996-05-17", 30], [5, "1996-06-16", 30], [6, "1996-07-16", 29], [7, "1996-08-14", 30], [8, "1996-09-13", 29], [9, "1996-10-12", 30], [10, "1996-11-11", 30], [11, "1996-12-11", 29], [12, "1997-01-09", 30]], "1997": [[1, "1997-02-08", 29], [2, "1997-03-09", 29], [3, "1997-04-07", 30], [4, "1997-05-07", 29], [5, "1997-06-05", 30], [6, "1997-07-05", 29], [7, "1997-08-03", 30], [8, "1997-09-02", 30], [9, "1997-10-02", 29], [10, "1997-10-31", 30], [11, "1997-11-30", 30], [12, "1997-12-30", 29]], "1998": [[1, "1998-01-28", 30], [2, "1998-02-27", 29], [3, "1998-03-28", 29], [4, "1998-04-26", 30], [5, "1998-05-26", 29], [-5, "1998-06-24", 29], [6, "1998-07-23", 30], [7, "1998-08-22", 30], [8, "1998-09-21", 29], [9, "1998-10-20", 30], [10, "1998-11-19", 30], [11, "1998-12-19", 30], [12, "1999-01-18", 29]], "2001": [[1, "2001-01-24", 30], [2, "2001-02-23", 30], [3, "2001-03-25", 30], [4, "2001-04-24", 29], [-4, "2001-05-23", 29], [5, "2001-06-21", 30], [6, "2001-07-21", 29], [7, "2001-08-19", 29], [8, "2001-09-17", 30], [9, "2001-10-17", 29], [10, "2001-11-15", 30], [11, "2001-12-15", 29], [12, "2002-01-13", 30]], "2005": [[1, "2005-02-09", 29], [2, "2005-03-10", 30], [3, "2005-04-09", 29], [4, "2005-05-08", 30], [5, "2005-06-07", 29], [6, "2005-07-06", 30], [7, "2005-08-05", 30], [8, "2005-09-04", 29], [9, "2005-10-03", 30], [10, "2005-11-02", 30], [11, "2005-12-02", 29], [12, "2005-12-31", 29]], "2012": [[1, "2012-01-23", 30], [2, "2012-02-22", 29], [3, "2012-03-22", 30], [-3, "2012-04-21", 30], [4, "2012-05-21", 30], [5, "2012-06-20", 29], [6, "2012-07-19", 30], [7, "2012-08-18", 29], [8, "2012-09-16", 29], [9, "2012-10-15", 30], [10, "2012-11-14", 29], [11, "2012-12-13", 30], [12, "2013-01-12", 29]], "2013": [[1, "2013-02-10", 30], [2, "2013-03-12", 29], [3, "2013-04-10", 30], [4, "2013-05-10", 30], [5, "2013-06-09", 29], [6, "2013-07-08", 30], [7, "2013-08-07", 29], [8, "2013-09-05", 30], [9, "2013-10-05", 29], [10, "2013-11-03", 30], [11, "2013-12-03", 29], [12, "2014-01-01", 30]], "2017": [[1, "2017-01-28", 29], [2, "2017-02-26", 30], [3, "2017-03-28", 29], [4, "2017-04-26", 30], [5, "2017-05-26", 29], [-5, "2017-06-24", 29], [6, "2017-07-23", 30], [7, "2017-08-22", 29], [8, "2017-09-20", 30], [9, "2017-10-20", 29], [10, "2017-11-18", 30], [11, "2017-12-18", 30], [12, "2018-01-17", 30]], "2019": [[1, "2019-02-05", 30], [2, "2019-03-07", 29], [3, "2019-04-05", 30], [4, "2019-05-05", 29], [5, "2019-06-03", 30], [6, "2019-07-03", 29], [7, "2019-08-01", 29], [8, "2019-08-30", 30], [9, "2019-09-29", 29], [10, "2019-10-28", 30], [11, "2019-11-27", 29], [12, "2019-12-26", 30]], "2020": [[1, "2020-01-25", 30], [2, "2020-02-24", 29], [3, "2020-03-24", 30], [4, "2020-04-23", 30], [-4, "2020-05-23", 29], [5, "2020-06-21", 30], [6, "2020-07-21", 29], [7, "2020-08-19", 29], [8, "2020-09-17", 30], [9, "2020-10-17", 29], [10, "2020-11-15", 30], [11, "2020-12-15", 29], [12, "2021-01-13", 30]], "2023": [[1, "2023-01-22", 29], [2, "2023-02-20", 30], [-2, "2023-03-22", 29], [3, "2023-04-20", 30], [4, "2023-05-20", 29], [5, "2023-06-18", 30], [6, "2023-07-18", 29], [7, "2023-08-16", 30], [8, "2023-09-15", 30], [9, "2023-10-15", 29], [10, "2023-11-13", 30], [11, "2023-12-13", 29], [12, "2024-01-11", 30]], "2026": [[1, "2026-02-17", 30], [2, "2026-03-19", 29], [3, "2026-04-17", 30], [4, "2026-05-17", 29], [5, "2026-06-15", 29], [6, "2026-07-14", 30], [7, "2026-08-13", 29], [8, "2026-09-11", 30], [9, "2026-10-11", 29], [10, "2026-11-09", 30], [11, "2026-12-09", 30], [12, "2027-01-08", 30]], "2027": [[1, "2027-02-07", 29], [2, "2027-03-08", 30], [3, "2027-04-07", 29], [4, "2027-05-06", 30], [5, "2027-06-05", 29], [6, "2027-07-04", 29], [7, "2027-08-02", 30], [8, "2027-09-01", 29], [9, "2027-09-30", 29], [10, "2027-10-29", 30], [11, "2027-11-28", 30], [12, "2027-12-28", 30]], "2028": [[1, "2028-01-27", 29], [2, "2028-02-25", 30], [3, "2028-03-26", 30], [4, "2028-04-25", 29], [5, "2028-05-24", 30], [-5, "2028-06-23", 29], [6, "2028-07-22", 29], [7, "2028-08-20", 30], [8, "2028-09-19", 29], [9, "2028-10-18", 29], [10, "2028-11-16", 30], [11, "2028-12-16", 30], [12, "2029-01-15", 29]], "2029": [[1, "2029-02-13", 30], [2, "2029-03-15", 30], [3, "2029-04-14", 29], [4, "2029-05-13", 30], [5, "2029-06-12", 30], [6, "2029-07-12", 29], [7, "2029-08-10", 29], [8, "2029-09-08", 30], [9, "2029-10-08", 29], [10, "2029-11-06", 29], [11, "2029-12-05", 30], [12, "2030-01-04", 30]], "2031": [[1, "2031-01-23", 30], [2, "2031-02-22", 29], [3, "2031-03-23", 30], [-3, "2031-04-22", 29], [4, "2031-05-21", 30], [5, "2031-06-20", 29], [6, "2031-07-19", 30], [7, "2031-08-18", 30], [8, "2031-09-17", 29], [9, "2031-10-16", 30], [10, "2031-11-15", 29], [11, "2031-12-14", 30], [12, "2032-01-13", 29]], "2034": [[1, "2034-02-19", 29], [2, "2034-03-20", 30], [3, "2034-04-19", 29], [4, "2034-05-18", 29], [5, "2034-06-16", 30], [6, "2034-07-16", 29], [7, "2034-08-14", 30], [8, "2034-09-13", 29], [9, "2034-10-12", 30], [10, "2034-11-11", 30], [11, "2034-12-11", 30], [12, "2035-01-10", 29]], "2036": [[1, "2036-01-28", 30], [2, "2036-02-27", 30], [3, "2036-03-28", 29], [4, "2036-04-26", 30], [5, "2036-05-26", 29], [6, "2036-06-24", 29], [-6, "2036-07-23", 30], [7, "2036-08-22", 29], [8, "2036-09-20", 29], [9, "2036-10-19", 30], [10, "2036-11-18", 30], [11, "2036-12-18", 29], [12, "2037-01-16", 30]], "2040": [[1, "2040-02-12", 30], [2, "2040-03-13", 29], [3, "2040-04-11", 30], [4, "2040-05-11", 30], [5, "2040-06-10", 29], [6, "2040-07-09", 30], [7, "2040-08-08", 30], [8, "2040-09-07", 29], [9, "2040-10-06", 30], [10, "2040-11-05", 29], [11, "2040-12-04", 30], [12, "2041-01-03", 29]], "2041": [[1, "2041-02-01", 30], [2, "2041-03-03", 29], [3, "2041-04-01", 29], [4, "2041-04-30", 30], [5, "2041-05-30", 29], [6, "2041-06-28", 30], [7, "2041-07-28", 30], [8, "2041-08-27", 29], [9, "2041-09-25", 30], [10, "2041-10-25", 30], [11, "2041-11-24", 29], [12, "2041-12-23", 30]], "2046": [[1, "2046-02-06", 30], [2, "2046-03-08", 29], [3, "2046-04-06", 30], [4, "2046-05-06", 30], [5, "2046-06-05", 29], [6, "2046-07-04", 29], [7, "2046-08-02", 30], [8, "2046-09-01", 29], [9, "2046-09-30", 29], [10, "2046-10-29", 30], [11, "2046-11-28", 29], [12, "2046-12-27", 30]], "2048": [[1, "2048-02-14", 29], [2, "2048-03-14", 30], [3, "2048-04-13", 30], [4, "2048-05-13", 29], [5, "2048-06-11", 30], [6, "2048-07-11", 30], [7, "2048-08-10", 29], [8, "2048-09-08", 30], [9, "2048-10-08", 29], [10, "2048-11-06", 30], [11, "2048-12-06", 29], [12, "2049-01-04", 29]], "2050": [[1, "2050-01-23", 30], [2, "2050-02-22", 29], [3, "2050-03-23", 29], [-3, "2050-04-21", 30], [4, "2050-05-21", 29], [5, "2050-06-19", 30], [6, "2050-07-19", 29], [7, "2050-08-17", 30], [8, "2050-09-16", 30], [9, "2050-10-16", 29], [10, "2050-11-14", 30], [11, "2050-12-14", 30]] };
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function dn(y, m, d) {
    return Math.round(Date.UTC(y, m - 1, d) / 864e5);
  }
  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }
  function isChong(a, b) {
    for (var i = 0; i < CH.length; i++) if (CH[i][0] === a && CH[i][1] === b || CH[i][1] === a && CH[i][0] === b) return true;
    return false;
  }
  var IDX = {};
  function entries(y) {
    if (IDX[y] !== void 0) return IDX[y];
    var t = TAB[y];
    if (!t) {
      IDX[y] = null;
      return null;
    }
    IDX[y] = t.map(function(e) {
      var s = e[1].split("-");
      return [e[0], dn(+s[0], +s[1], +s[2]), e[2]];
    });
    return IDX[y];
  }
  function klunar(y, m, d) {
    var t = dn(y, m, d);
    for (var Y = y - 1; Y <= y; Y++) {
      var es = entries(Y);
      if (!es) continue;
      for (var i = 0; i < es.length; i++) if (t >= es[i][1] && t < es[i][1] + es[i][2]) return { m: es[i][0], d: t - es[i][1] + 1 };
    }
    var L = window.Solar.fromYmd(y, m, d).getLunar();
    return { m: L.getMonth(), d: L.getDay() };
  }
  function lunarToSolar(y, sm, d) {
    var es = entries(y);
    if (es) {
      for (var i = 0; i < es.length; i++) {
        if (es[i][0] !== sm) continue;
        if (d < 1 || d > es[i][2]) return null;
        var t = new Date((es[i][1] + d - 1) * 864e5);
        return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
      }
      if (!window.Lunar) return null;
    }
    if (!window.Lunar || !window.Solar) return null;
    try {
      var s = window.Lunar.fromYmd(y, sm, d).getSolar();
      var out = [s.getYear(), s.getMonth(), s.getDay()];
      var back = window.Solar.fromYmd(out[0], out[1], out[2]).getLunar();
      if (back.getYear() !== y || back.getMonth() !== sm || back.getDay() !== d) return null;
      return out;
    } catch (e) {
      return null;
    }
  }
  function zhiOf(y, m, d) {
    return window.Solar.fromYmd(y, m, d).getLunar().getDayZhi();
  }
  function validSolar(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }
  function parseBirth(raw, lunar, leap) {
    var m = /^(\d{4})\D?(\d{1,2})\D?(\d{1,2})$/.exec(String(raw || "").trim());
    if (!m) return { err: "생년월일을 1990-05-15처럼 숫자로 넣어 주세요." };
    var y = +m[1], mo = +m[2], d = +m[3], s;
    var now = /* @__PURE__ */ new Date();
    if (y < 1914 || y > now.getFullYear()) return { err: "1914년부터 올해까지의 생년월일을 넣어 주세요." };
    if (lunar) {
      s = lunarToSolar(y, leap ? -mo : mo, d);
      if (!s) return { err: "그 음력 날짜는 없는 날이에요. 달·일(윤달 여부)을 다시 확인해 주세요." };
    } else {
      if (!validSolar(y, mo, d)) return { err: "그 양력 날짜는 없는 날이에요. 다시 확인해 주세요." };
      s = [y, mo, d];
    }
    var age = now.getFullYear() - s[0] - (now.getMonth() + 1 < s[1] || now.getMonth() + 1 === s[1] && now.getDate() < s[2] ? 1 : 0);
    if (age < 14) return { err: "만 14세 이상 이용할 수 있어요." };
    if (age > 120) return { err: "1914년부터 올해까지의 생년월일을 넣어 주세요." };
    return { zhi: zhiOf(s[0], s[1], s[2]), label: y + "-" + pad(mo) + "-" + pad(d) + (lunar ? leap ? "(음력 윤달)" : "(음력)" : "(양력)") };
  }
  function monthData(y, m, zhis) {
    var n = new Date(Date.UTC(y, m, 0)).getUTCDate(), out = [];
    for (var d = 1; d <= n; d++) {
      var k = klunar(y, m, d), z = zhiOf(y, m, d);
      var son = k.d % 10 === 9 || k.d % 10 === 0;
      var ch = zhis.map(function(a) {
        return isChong(a, z);
      });
      var any = ch.indexOf(true) >= 0;
      out.push({ d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay(), lm: k.m, ld: k.d, zhi: z, son, ch, mark: son ? any ? "○" : "◎" : "" });
    }
    return out;
  }
  function lunarText(r, short) {
    var mm = r.lm < 0 ? "윤" + -r.lm : "" + r.lm;
    return short ? "음" + mm + "." + r.ld : (r.lm < 0 ? "윤" + -r.lm : r.lm) + "월 " + r.ld + "일";
  }
  function suggest(days, skipBefore) {
    var c = days.filter(function(r) {
      return r.mark === "◎" && r.d >= skipBefore;
    });
    c.sort(function(a, b) {
      var wa = a.wd === 0 || a.wd === 6 ? 0 : 1, wb = b.wd === 0 || b.wd === 6 ? 0 : 1;
      return wa - wb || a.d - b.d;
    });
    var pick = [], i;
    for (i = 0; i < c.length && pick.length < 3; i++) {
      var near = pick.some(function(p) {
        return Math.abs(p.d - c[i].d) === 1;
      });
      if (!near) pick.push(c[i]);
    }
    for (i = 0; i < c.length && pick.length < 3; i++) if (pick.indexOf(c[i]) < 0) pick.push(c[i]);
    return pick;
  }
  var DIRS = ["북", "북동", "동", "남동", "남", "남서", "서", "북서"];
  function samsal(zi) {
    var g = zi % 4;
    return ["남", "서", "북", "동"][g === 0 ? 0 : g === 1 ? 3 : g === 2 ? 2 : 1];
  }
  function daejang(zi) {
    return ["서", "서", "북", "북", "북", "동", "동", "동", "남", "남", "남", "서"][zi];
  }
  function sajuYearBranch(y, m, d) {
    var zhi = null;
    try {
      if (window.Solar && window.Solar.fromYmdHms) {
        var lu = window.Solar.fromYmdHms(y, m, d, 12, 0, 0).getLunar();
        if (lu.getYearZhiByLiChun) zhi = lu.getYearZhiByLiChun();
      }
    } catch (e) {
      zhi = null;
    }
    if (zhi) return { zi: ZH.indexOf(zhi), fixed: false, y: zhiYear(zhi, y, m, d) };
    var before = m < 2 || m === 2 && d < 4;
    var ry = before ? y - 1 : y;
    return { zi: ((ry - 4) % 12 + 12) % 12, fixed: true, y: ry };
  }
  function zhiYear(zhi, y, m, d) {
    var zi = ZH.indexOf(zhi);
    return ((y - 4) % 12 + 12) % 12 === zi ? y : y - 1;
  }
  function compassSvg(a, b) {
    var C = 130, R = 92, o = '<svg viewBox="0 0 260 260" width="260" height="260" role="img" aria-label="8방위 나침반, 전해 오는 풍습에서 피했다는 방향 ' + (a === b ? a : a + "쪽과 " + b) + '쪽">';
    o += '<circle cx="130" cy="130" r="104" fill="none" stroke="#6B5A33" stroke-width="1.5"/><circle cx="130" cy="130" r="78" fill="none" stroke="#2c2a22" stroke-width="1"/>';
    DIRS.forEach(function(n, k) {
      var rad = k * Math.PI / 4, sx = Math.sin(rad), sy = -Math.cos(rad);
      var x1 = C + 18 * sx, y1 = C + 18 * sy, x2 = C + 74 * sx, y2 = C + 74 * sy, tx = C + R * sx, ty = C + R * sy;
      var big = n.length === 1, fs = big ? 15 : 14, isA = n === a, isB = n === b;
      var ln = isA ? "#E6C27A" : isB ? "#B8B2A6" : "#6B5A33";
      o += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + ln + '" stroke-width="' + (isA ? 3 : 1.5) + '"' + (isB && !isA ? ' stroke-dasharray="4 5"' : "") + "/>";
      if (isA) o += '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="17" fill="#E6C27A"/>';
      if (isB) o += '<circle cx="' + tx.toFixed(1) + '" cy="' + ty.toFixed(1) + '" r="' + (isA ? 21 : 17) + '" fill="none" stroke="#B8B2A6" stroke-dasharray="3 3"/>';
      o += '<text x="' + tx.toFixed(1) + '" y="' + (ty + 5).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + (isA ? "#0B0B0B" : isB ? "#E4E0D6" : "#B8B2A6") + '">' + n + "</text>";
    });
    return o + '<circle cx="130" cy="130" r="5" fill="#E6C27A"/></svg>';
  }
  function dirHtml() {
    var d = st.sel || 15;
    var r = sajuYearBranch(st.y, st.m, d);
    var a = samsal(r.zi), b = daejang(r.zi);
    var n = /* @__PURE__ */ new Date(), nr = sajuYearBranch(n.getFullYear(), n.getMonth() + 1, n.getDate());
    var yl = r.y === nr.y ? "올해" : r.y + "년";
    var edge = st.m === 2 ? '<p class="dnote">2월은 입춘(2월 4일 무렵)을 기준으로 해가 바뀌어요. 위 날짜를 누르면 그 날짜 기준으로 바뀌어요. 입춘 날은 시각에 따라 해가 바뀌어요.</p>' : st.m === 1 ? '<p class="dnote">1월은 입춘 전이라 전해 기준이에요.</p>' : "";
    return '<div class="dir"><h3 class="dh">참고용 방향</h3><p class="dsub">예로부터 그해 이사할 때 피했다는 방향이에요(전해 오는 풍습·역학 칼럼, 참고용).</p><div class="cp">' + compassSvg(a, b) + '</div><div class="dr"><div><b>' + yl + " 삼살 " + a + "쪽 · 대장군 " + b + "쪽</b><small>입춘으로 바뀌는 " + r.y + "년 기준, 전해 오는 풍습이에요. 방향을 재는 기준은 집마다 달리 말해요.</small><small>나침반에서 금색 칸은 삼살, 점선 칸은 대장군이에요." + (a === b ? " 이 해는 두 방향이 같아요." : "") + '</small></div></div><div class="dr"><div><b>내 생일에 맞는 방향</b><small>준비 중이에요.</small></div></div>' + edge + '<p class="dnote">방향은 전해 오는 풍습 하나일 뿐이에요. 집을 고를 때는 생활·교통·비용을 먼저 보세요.</p></div>';
  }
  var CSS = [
    '#R{box-sizing:border-box;max-width:640px;margin:0 auto;padding:20px 16px 28px;background:#fbf7ef;color:#1e1e1e;font-family:"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif;font-size:16px;line-height:1.5;text-align:left;letter-spacing:0;color-scheme:dark}',
    "#R *{box-sizing:border-box;margin:0}",
    "#R button,#R input{font-family:inherit;letter-spacing:0;text-transform:none}",
    "#R .hero{background:#fbf7ef;border:1px solid #c9a96a;border-radius:12px;padding:14px 14px 12px}",
    "#R .hrow{display:flex;align-items:center;gap:12px}",
    "#R .ring{width:72px;height:72px;flex:none;mix-blend-mode:lighten;display:block;max-width:none}",
    "#R .k{display:inline-block;border:1px solid #c9a96a;border-radius:999px;padding:1px 10px;font-size:14px;line-height:22px;color:#5e574d}",
    '#R .h{font-family:"Noto Serif KR",Georgia,serif;font-weight:700;color:#8a5a1e;font-size:32px;line-height:38px;margin:2px 0 2px;border:0;padding:0;background:none}',
    "#R .lead{font-size:15px;line-height:22px;word-break:keep-all;color:#1e1e1e}",
    "#R .els{display:flex;align-items:center;gap:6px;margin-top:10px;border-top:1px solid #c9a96a;padding-top:8px}",
    "#R .els img{width:30px;height:30px;mix-blend-mode:lighten;max-width:none}",
    "#R .ai{font-size:14px;color:#5e574d;margin-left:auto}",
    "#R .tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 12px}",
    "#R .tabs button{min-height:48px;padding:0;border-radius:12px;border:1px solid #c9a96a;background:#fbf7ef;color:#1e1e1e;font-weight:700;font-size:17px;line-height:21px;cursor:pointer}",
    "#R .tabs .on{border:2px solid #c9a96a;color:#8a5a1e}",
    "#R .f{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:52px;background:#fbf7ef;border:1px solid #c9a96a;border-radius:12px;padding:0 14px;margin-bottom:8px;font-size:17px;color:#1e1e1e}",
    "#R .f:focus-within{border-color:#c9a96a}",
    "#R .f input[type=text],#R .f input[type=month]{flex:1;min-width:0;min-height:44px;background:transparent;border:0;outline:0;padding:0;color:#1e1e1e;font-size:17px;text-align:right;-webkit-appearance:none;appearance:none}",
    "#R .f input::placeholder{color:#5e574d;opacity:1}",
    "#R .f input[type=checkbox]{width:24px;height:24px;accent-color:#1e1e1e;margin:0 0 0 8px}",
    "#R .f label{display:flex;align-items:center;width:100%;justify-content:space-between;min-height:50px}",
    "#R .seg{display:flex;gap:6px}",
    "#R .seg button{min-height:44px;padding:0 12px;border-radius:10px;border:1px solid #c9a96a;background:#fbf7ef;color:#5e574d;font-size:15px;cursor:pointer}",
    "#R .seg .on{border:2px solid #c9a96a;color:#8a5a1e;font-weight:700}",
    "#R .btn{display:block;width:100%;min-height:52px;padding:0;border:0;border-radius:10px;background:#b23a28;color:#ffffff;font-weight:700;font-size:17px;line-height:21px;margin:6px 0 18px;cursor:pointer}",
    "#R button:focus-visible{outline:2px solid #c9a96a;outline-offset:2px}",
    "#R .er{margin:-8px 0 14px;font-size:15px;line-height:22px;color:#8a5a1e;word-break:keep-all}",
    "#R .er:empty{display:none}",
    "#R [hidden]{display:none!important}",
    "#R .cal{background:#fbf7ef;border:1px solid #c9a96a;border-radius:16px;padding:14px 10px 12px}",
    "#R .mon{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}",
    '#R .mon b{font-family:"Noto Serif KR",serif;color:#8a5a1e;font-size:21px;font-weight:600}',
    "#R .mon button{width:44px;height:44px;padding:0;border:1px solid #c9a96a;border-radius:10px;background:transparent;color:#8a5a1e;font-size:18px;cursor:pointer}",
    "#R .mon button:disabled{opacity:.35;cursor:default}",
    "#R .rec{background:#fbf7ef;border:1px solid #c9a96a;border-radius:12px;padding:10px 12px;margin:0 0 10px}",
    '#R .rt{font-family:"Noto Serif KR",serif;color:#8a5a1e;font-size:19px;line-height:26px;font-weight:600;margin-bottom:4px}',
    "#R .ri{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;padding:6px 0;border-top:1px solid #c9a96a}",
    "#R .ri b{font-size:17px;color:#1e1e1e}",
    "#R .ri .tag{font-size:14px;border:1px solid #c9a96a;border-radius:999px;padding:0 8px;color:#5e574d}",
    "#R .ri small{flex-basis:100%;font-size:15px;line-height:22px;color:#5e574d}",
    "#R .rn{font-size:14px;line-height:21px;color:#5e574d;margin-top:4px;word-break:keep-all}",
    "#R .cal-tag{font-size:15px;color:#5e574d;text-align:center;margin:-4px 0 8px}",
    "#R .cal-tag b{color:#8a5a1e}",
    "#R .borrow{font-size:14px;line-height:21px;color:#5e574d;text-align:center;margin:0 6px 8px;word-break:keep-all}",
    "#R .lg{text-wrap:pretty;margin:0 2px 10px;padding:8px 10px;border:1px solid #c9a96a;border-radius:10px;font-size:15px;line-height:24px;word-break:keep-all;color:#1e1e1e}",
    "#R .lg div{display:flex;gap:8px;text-wrap:pretty}",
    "#R .lg span{color:#8a5a1e;width:18px;flex:none}",
    "#R .w,#R .grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}",
    "#R .w div{text-align:center;font-size:14px;color:#5e574d;padding:2px 0 4px}",
    "#R .grid .sp{visibility:hidden}",
    "#R .d{min-width:0;min-height:64px;border:1px solid #c9a96a;border-radius:10px;background:#fbf7ef;color:#1e1e1e;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:5px 0 3px;cursor:pointer}",
    "#R .d b{font-size:16px;font-weight:600;line-height:20px}",
    "#R .d i{font-style:normal;font-size:17px;line-height:20px;color:#8a5a1e;min-height:20px}",
    "#R .d u{text-decoration:none;font-size:14px;line-height:18px;color:#5e574d;white-space:nowrap}",
    "#R .d.g{border-color:#c9a96a}",
    "#R .d.o{border-color:#c9a96a;border-style:dashed}",
    "#R .d.sel{background:#b23a28;border-color:#c9a96a}",
    "#R .d.sel b,#R .d.sel i,#R .d.sel u{color:#ffffff}",
    "#R .pick{margin-top:12px;background:#fbf7ef;border:1px solid #c9a96a;border-radius:12px;padding:12px 14px;font-size:17px;line-height:28px;word-break:keep-all;color:#1e1e1e}",
    "#R .pick b{color:#8a5a1e;font-weight:700}",
    "#R .none{background:#fbf7ef;border:1px solid #c9a96a;border-radius:12px;padding:10px 12px;margin:0 0 10px;font-size:15px;line-height:24px;color:#5e574d;word-break:keep-all}",
    "#R .note{margin-top:16px;border-top:1px solid #c9a96a;padding-top:12px;font-size:15px;line-height:24px;color:#5e574d;word-break:keep-all}",
    "#R .note+.note{margin-top:8px;border-top:0;padding-top:0}",
    "#R .dir{margin-top:14px;background:#fbf7ef;border:1px solid #c9a96a;border-radius:16px;padding:16px 14px}",
    '#R .dh{font-family:"Noto Serif KR",Georgia,serif;color:#8a5a1e;font-size:21px;line-height:28px;font-weight:600;border:0;padding:0;background:none;margin:0}',
    "#R .dsub{font-size:15px;line-height:24px;color:#5e574d;margin:2px 0 8px;word-break:keep-all}",
    "#R .cp{display:flex;justify-content:center;margin:4px 0 6px}",
    "#R .cp svg{max-width:100%;height:auto}",
    "#R .dr{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:#fbf7ef;margin-top:8px;font-size:17px;line-height:26px;word-break:keep-all}",
    "#R .dr .m{flex:none;width:22px;height:22px;border-radius:50%;margin-top:2px}",
    "#R .dr .g{background:#b23a28}#R .dr .a{border:2px dashed #dccfb6}",
    "#R .dr b{color:#1e1e1e}#R .dr small{display:block;font-size:15px;line-height:22px;color:#5e574d}",
    "#R .dnote{font-size:15px;line-height:24px;color:#5e574d;margin-top:10px;word-break:keep-all}"
  ].join("").replace(/#R/g, "#" + ROOT_ID);
  var st = { t: 0, shown: false, y: 0, m: 0, sel: 0, mine: null, pt: null, days: null };
  var root, els = {};
  function img(n) {
    return IMG_BASE ? '<img src="' + esc(IMG_BASE + n) + '" alt="">' : "";
  }
  function heroHtml() {
    var emb = IMG_BASE ? '<div class="els">' + ["oak", "sunshine", "rock", "blade", "ocean"].map(function(e) {
      return img("taekil_el_" + e + "_60.png");
    }).join("") + '<span class="ai">그림은 AI로 만들었어요</span></div>' : "";
    return '<div class="hero"><div class="hrow">' + (IMG_BASE ? img("taekil_ring_144.png").replace("<img ", '<img class="ring" ') : "") + '<div><span class="k">무료 · 가입 없음 · 참고용</span><h2 class="h">택일</h2><p class="lead">예로부터 날을 고를 때 보던 것을 내 달력에 모아 드려요</p></div></div>' + emb + "</div>";
  }
  function personRows(p, label) {
    return '<label class="f"><span>' + label + '</span><input type="text" id="' + ROOT_ID + "-" + p + '" inputmode="numeric" autocomplete="off" maxlength="10" placeholder="1990-05-15"></label><div class="f"><span>생일 양력/음력</span><span class="seg" data-seg="' + p + '"><button type="button" class="on" aria-pressed="true" data-v="s">양력</button><button type="button" aria-pressed="false" data-v="l">음력</button></span></div><div class="f" data-leap="' + p + '" hidden><label><span>윤달에 태어났어요</span><input type="checkbox" id="' + ROOT_ID + "-" + p + 'leap"></label></div>';
  }
  function build() {
    var tabs = TYPES.map(function(t, i) {
      return '<button type="button" data-t="' + i + '" aria-pressed="' + (i === 0) + '"' + (i === 0 ? ' class="on"' : "") + ">" + t.n + "</button>";
    }).join("");
    root.innerHTML = "<style>" + CSS + "</style>" + heroHtml() + '<div class="tabs" role="group" aria-label="어떤 날을 고르나요">' + tabs + '</div><div data-p="me">' + personRows("me", "내 생년월일") + '</div><div data-p="pt" hidden>' + personRows("pt", "상대 생년월일") + '</div><label class="f"><span>달</span><input type="month" id="' + ROOT_ID + '-ym" min="2000-01" max="2050-12" placeholder="2026-11"></label><button type="button" class="btn" data-go>달력 보기 →</button><p class="er" role="alert" id="' + ROOT_ID + '-er"></p><div id="' + ROOT_ID + '-out" aria-live="polite"></div><p class="note">예로부터 이렇게 골랐다는 이야기예요. 날짜를 정해 드리는 것은 아니니, 실제 일정은 상황에 맞게 정하세요. 사주는 전통 해석일 뿐 검증된 예측이 아니라 참고용이에요. 만 14세 이상 이용할 수 있어요.</p><p class="note">입력한 생년월일은 이 화면 안에서만 쓰고, 저장하거나 보내지 않아요.</p>';
    els.er = root.querySelector("#" + ROOT_ID + "-er");
    els.out = root.querySelector("#" + ROOT_ID + "-out");
    els.ym = root.querySelector("#" + ROOT_ID + "-ym");
    var n = /* @__PURE__ */ new Date();
    els.ym.value = n.getFullYear() + "-" + pad(n.getMonth() + 1);
  }
  function seg(p) {
    var b = root.querySelector('[data-seg="' + p + '"] .on');
    return b && b.getAttribute("data-v") === "l";
  }
  function val(id) {
    return root.querySelector("#" + ROOT_ID + "-" + id);
  }
  function setErr(s) {
    els.er.textContent = s || "";
  }
  function readPeople() {
    var me = parseBirth(val("me").value, seg("me"), val("meleap").checked);
    if (me.err) return { err: (st.t === 1 ? "내 생년월일: " : "") + me.err };
    var pt = null;
    if (st.t === 1) {
      pt = parseBirth(val("pt").value, seg("pt"), val("ptleap").checked);
      if (pt.err) return { err: "상대 생년월일: " + pt.err };
    }
    return { me, pt };
  }
  function readYm() {
    var m = /^(\d{4})-(\d{1,2})$/.exec(els.ym.value.trim());
    if (!m) return null;
    var v = +m[1] * 12 + (+m[2] - 1);
    return v < MIN_YM || v > MAX_YM ? -1 : v;
  }
  function hasLib() {
    return !!(window.Solar && window.Solar.fromYmd);
  }
  function go() {
    setErr("");
    if (!hasLib()) {
      setErr("달력을 만들 준비가 아직 안 됐어요. 잠시 뒤 다시 눌러 주세요.");
      return;
    }
    var p = readPeople();
    if (p.err) {
      setErr(p.err);
      return;
    }
    var ym = readYm();
    if (ym === null) {
      setErr("달을 고르거나 2026-11처럼 넣어 주세요.");
      return;
    }
    if (ym === -1) {
      setErr("2000년 1월부터 2050년 12월까지 볼 수 있어요.");
      return;
    }
    st.mine = p.me;
    st.pt = p.pt;
    st.y = Math.floor(ym / 12);
    st.m = ym % 12 + 1;
    st.shown = true;
    st.sel = 0;
    draw(true);
  }
  function typeName() {
    return TYPES[st.t].n;
  }
  function whoText() {
    return st.t === 1 ? "두 사람 생일 글자" : "내 생일 글자";
  }
  function markWord(r) {
    if (r.mark === "◎") return "손 없는 날, " + whoText() + (st.t === 1 ? "와 모두" : "와") + " 부딪치지 않음";
    if (r.mark === "○") return "손 없는 날, " + (st.t === 1 ? "생일 글자와 부딪치는 쪽이 있음" : "내 생일 글자와 부딪침");
    return "표시 없음";
  }
  function zname(z) {
    var i = ZH.indexOf(z);
    return ZK.charAt(i) + "(" + z + ")";
  }
  function pickHtml(r) {
    var head = "<b>" + st.m + "월 " + r.d + "일(" + WK.charAt(r.wd) + ") · 음력 " + lunarText(r, false) + "</b><br>";
    var mine = r.ch[0], pt = st.t === 1 ? r.ch[1] : false, any = mine || pt, who;
    if (st.t === 1) who = mine && pt ? "두 사람 모두의" : mine ? "내 쪽의" : "상대 쪽의";
    else who = "내";
    var pair = "이날 글자는 " + zname(r.zhi) + "이고, " + who + " 생일 글자와 서로 마주 보는 짝이에요.";
    if (r.mark === "◎") return head + "손 없는 날이고, " + (st.t === 1 ? "두 사람 생일 글자와 모두" : "내 생일 글자와") + " 부딪치지 않는 날이에요.";
    if (r.mark === "○") return head + "손 없는 날이에요. 다만 " + pair + " 전통에서는 이런 날을 따로 살펴보기도 했어요. 참고만 해 주세요.";
    return head + "손 없는 날 표시가 붙지 않는 날이에요. 날짜는 일정과 형편에 맞게 정하시면 돼요." + (any ? " 참고로 " + pair : "");
  }
  function draw(keepSel) {
    if (!st.shown) {
      els.out.innerHTML = "";
      return;
    }
    var zh = [st.mine.zhi];
    if (st.t === 1) zh.push(st.pt.zhi);
    var days = monthData(st.y, st.m, zh);
    st.days = days;
    var now = /* @__PURE__ */ new Date(), cur = now.getFullYear() === st.y && now.getMonth() + 1 === st.m;
    var sug = suggest(days, cur ? now.getDate() : 1);
    if (!st.sel) st.sel = sug.length ? sug[0].d : 0;
    var ymi = st.y * 12 + st.m - 1;
    var tag = '<p class="cal-tag"><b>' + typeName() + "</b> · " + st.mine.label + "생" + (st.t === 1 ? " · " + st.pt.label + "생" : "") + " 기준</p>";
    var borrow = st.t === 0 ? "" : '<p class="borrow">' + typeName() + "은 이사 때 쓰던 기준을 빌려 같이 본 참고예요.</p>";
    var who = whoText();
    var recHtml;
    if (sug.length) {
      recHtml = '<div class="rec"><p class="rt">' + (cur ? "이번 달" : st.m + "월") + ' 참고해 볼 날</p>' + sug.map(function(r) {
        var we = r.wd === 0 || r.wd === 6;
        return '<div class="ri"><b>' + st.m + "월 " + r.d + "일(" + WK.charAt(r.wd) + ')</b><span class="tag">' + (we ? "주말" : "평일") + "</span><small>손 없는 날 · " + who + (st.t === 1 ? "와 모두" : "와") + " 부딪치지 않음</small></div>";
      }).join("") + '<p class="rn">예로부터 이렇게 본 날이에요. 고르는 건 일정에 맞게 직접 정하세요.</p></div>';
    } else {
      recHtml = '<div class="none">' + (cur && suggest(days, 1).length ? "이번 달 남은 날에는 ◎ 표시가 붙은 날이 없어요. 다음 달을 눌러 살펴보세요." : (cur ? "이번 달" : st.m + "월") + "에는 ◎ 표시가 붙은 날이 없어요. ○ 날짜를 참고하거나 다른 달도 살펴보세요.") + " 날짜는 일정에 맞게 직접 정하시면 돼요.</div>";
    }
    var lg = '<div class="lg"><div><span>◎</span>' + (st.t === 1 ? "손 없는 날이면서 두 사람 생일 글자와 모두 부딪치지 않는 날" : "손 없는 날이면서 내 생일 글자와 부딪치지 않는 날") + "</div><div><span>○</span>" + (st.t === 1 ? "손 없는 날이지만 한 사람이라도 생일 글자와 부딪치는 날" : "손 없는 날이지만 내 생일 글자와 부딪치는 날") + "</div><div><span>·</span>표시 없음 = 손 있는 날(평소처럼 지내는 날이에요)</div><div><span>·</span>작은 숫자는 음력 날짜, '음10.1'은 음력 10월 1일</div></div>";
    var lead = days[0].wd, cells = "";
    for (var i = 0; i < lead; i++) cells += '<span class="d sp" aria-hidden="true"></span>';
    days.forEach(function(r) {
      var cls = "d" + (r.mark === "◎" ? " g" : r.mark === "○" ? " o" : "") + (r.d === st.sel ? " sel" : "");
      var u = r.d === 1 || r.ld === 1 ? lunarText(r, true) : "" + r.ld;
      cells += '<button type="button" class="' + cls + '" data-d="' + r.d + '" aria-pressed="' + (r.d === st.sel) + '" aria-label="' + st.m + "월 " + r.d + "일 " + WK.charAt(r.wd) + "요일, 음력 " + lunarText(r, false) + ", " + markWord(r) + '"><b>' + r.d + "</b><i>" + r.mark + "</i><u>" + u + "</u></button>";
    });
    var pk = st.sel ? '<div class="pick">' + pickHtml(days[st.sel - 1]) + "</div>" : "";
    els.out.innerHTML = '<div class="cal"><div class="mon"><button type="button" data-mv="-1" aria-label="이전 달"' + (ymi <= MIN_YM ? " disabled" : "") + ">‹</button><b>" + st.y + "년 " + st.m + '월</b><button type="button" data-mv="1" aria-label="다음 달"' + (ymi >= MAX_YM ? " disabled" : "") + ">›</button></div>" + recHtml + tag + borrow + lg + '<div class="w"><div>일</div><div>월</div><div>화</div><div>수</div><div>목</div><div>금</div><div>토</div></div><div class="grid">' + cells + "</div>" + pk + "</div>" + (st.t === 0 ? dirHtml() : "");
    if (!keepSel) return;
    els.ym.value = st.y + "-" + pad(st.m);
  }
  function onClick(e) {
    var b = e.target.closest ? e.target.closest("button") : null;
    if (!b || !root.contains(b)) return;
    if (b.hasAttribute("data-go")) return go();
    if (b.hasAttribute("data-t")) {
      st.t = +b.getAttribute("data-t");
      [].forEach.call(root.querySelectorAll(".tabs button"), function(x) {
        var on = x === b;
        x.className = on ? "on" : "";
        x.setAttribute("aria-pressed", on);
      });
      root.querySelector('[data-p="pt"]').hidden = st.t !== 1;
      root.querySelector('[data-p="me"] .f span').textContent = "내 생년월일";
      setErr("");
      if (st.shown) {
        if (st.t === 1 && !st.pt) {
          st.shown = false;
          draw();
          setErr("상대 생년월일을 넣고 달력 보기를 눌러 주세요.");
          return;
        }
        st.sel = 0;
        draw();
      }
      return;
    }
    if (b.parentNode && b.parentNode.hasAttribute("data-seg")) {
      var p = b.parentNode.getAttribute("data-seg");
      [].forEach.call(b.parentNode.children, function(x) {
        var on = x === b;
        x.className = on ? "on" : "";
        x.setAttribute("aria-pressed", on);
      });
      root.querySelector('[data-leap="' + p + '"]').hidden = b.getAttribute("data-v") !== "l";
      return;
    }
    if (b.hasAttribute("data-mv")) {
      var v = st.y * 12 + st.m - 1 + +b.getAttribute("data-mv");
      if (v < MIN_YM || v > MAX_YM) return;
      st.y = Math.floor(v / 12);
      st.m = v % 12 + 1;
      st.sel = 0;
      draw(true);
      var nb = els.out.querySelector('[data-mv="' + b.getAttribute("data-mv") + '"]');
      if (nb && !nb.disabled) nb.focus();
      return;
    }
    if (b.hasAttribute("data-d")) {
      st.sel = +b.getAttribute("data-d");
      draw();
      var nd = els.out.querySelector('[data-d="' + st.sel + '"]');
      if (nd) nd.focus();
    }
  }
  function onInput(e) {
    var t = e.target;
    if (t.id === ROOT_ID + "-me" || t.id === ROOT_ID + "-pt") {
      var dg = t.value.replace(/\D/g, "").slice(0, 8);
      if (dg.length === 8 || e.inputType && e.inputType.indexOf("delete") === 0) {
        if (dg.length > 6) dg = dg.slice(0, 4) + "-" + dg.slice(4, 6) + "-" + dg.slice(6);
        else if (dg.length > 4) dg = dg.slice(0, 4) + "-" + dg.slice(4);
        t.value = dg;
      }
    }
  }
  function onKey(e) {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox") {
      e.preventDefault();
      go();
    }
  }
  function init() {
    root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = ROOT_ID;
      var cur = document.currentScript;
      if (cur && cur.parentNode) cur.parentNode.insertBefore(root, cur);
      else document.body.appendChild(root);
    }
    if (root.getAttribute("data-img-base") && !IMG_BASE) IMG_BASE = root.getAttribute("data-img-base");
    if (IMG_BASE && IMG_BASE.charAt(IMG_BASE.length - 1) !== "/") IMG_BASE += "/";
    [
      ["fonts.googleapis.com/css2?family=Noto+Serif+KR", "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700&display=swap"],
      ["orioncactus/pretendard", "https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"]
    ].forEach(function(f) {
      var has = [].some.call(document.querySelectorAll("link[rel=stylesheet]"), function(l2) {
        return (l2.href || "").indexOf(f[0]) >= 0;
      });
      if (!has) {
        var l = document.createElement("link");
        l.rel = "stylesheet";
        l.href = f[1];
        document.head.appendChild(l);
      }
    });
    root.setAttribute("lang", "ko");
    root.setAttribute("translate", "no");
    build();
    root.addEventListener("click", onClick);
    root.addEventListener("input", onInput);
    root.addEventListener("keydown", onKey);
  }
  var mountTag = document.currentScript;
  var mount = document.getElementById(ROOT_ID);
  if (!mount) {
    mount = document.createElement("div");
    mount.id = ROOT_ID;
    if (mountTag && mountTag.parentNode) mountTag.parentNode.insertBefore(mount, mountTag);
    else if (document.body) document.body.appendChild(mount);
  }
  var started = false;
  function start() {
    if (started) return;
    started = true;
    if (!mount.parentNode && document.body) document.body.appendChild(mount);
    init();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.KSajuTaekil = {
    version: 2,
    month: function(y, m, birthZhi) {
      return monthData(y, m, birthZhi);
    },
    lunar: klunar,
    direction: function(y, m, d) {
      var r = sajuYearBranch(y, m, d);
      return { year: r.y, samsal: samsal(r.zi), daejang: daejang(r.zi), fixed: r.fixed };
    }
  };
})();
