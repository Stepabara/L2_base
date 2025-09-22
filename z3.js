
stepa@Stepan MINGW64 ~
$ git clone https://github.com/Stepabara/L2_base.git
Cloning into 'L2_base'...
warning: You appear to have cloned an empty repository.

stepa@Stepan MINGW64 ~
$ cd /c/Users/user/L2_base
bash: cd: /c/Users/user/L2_base: No such file or directory

stepa@Stepan MINGW64 ~
$ cd /c/Users/stepa/L2_base

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z1.js
function hasTwoCubeSums(n) {
  let foundPairs = [];
  for (let i = 1; i <= Math.cbrt(n); i++) {
    for (let j = i + 1; j <= Math.cbrt(n); j++) {
      let sum = i ** 3 + j ** 3;
      if (sum === n) {
        foundPairs.push([i, j]);
      }
    }
  }
  for (let i = 0; i < foundPairs.length; i++) {
    for (let j = i + 1; j < foundPairs.length; j++) {
      let [a1, b1] = foundPairs[i];
      let [a2, b2] = foundPairs[j];

      let all = new Set([a1, b1, a2, b2]);
      if (all.size === 4) {
        return true;
      }
    }
  }
  return false;
}

stepa@Stepan MINGW64 ~/L2_base (main)
$ function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
bash: syntax error near unexpected token `{'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: let: =: syntax error: operand expected (error token is "=")
bash: let: =: syntax error: operand expected (error token is "=")
bash: syntax error near unexpected token `('
[1] 709
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]
[1] 715
bash: let: =: syntax error: operand expected (error token is "=")
[2] 716
/usr/bin/bash: line 13: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )
bash: syntax error near unexpected token `net'
bash: syntax error near unexpected token `hostPart'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[[200~function ipv4Parser(ip, mask) {
bash: syntax error near unexpected token `('
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
stepa@Stepan MINGW64 ~/L2_base (main)
$   let ipParts = ip.split('.').map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let maskParts = mask.split('.').map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let network = [];
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$   let host = [];
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   for (let i = 0; i < 4; i++) {
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$     let net = ipParts[i] & maskParts[i];
[1] 782
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]

stepa@Stepan MINGW64 ~/L2_base (main)
$     let hostPart = ipParts[i] & (~maskParts[i]) & 255;
[1] 788
bash: let: =: syntax error: operand expected (error token is "=")
[2] 789
/usr/bin/bash: line 30: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )

stepa@Stepan MINGW64 ~/L2_base (main)
$     network.push(net);
bash: syntax error near unexpected token `net'

stepa@Stepan MINGW64 ~/L2_base (main)
$     host.push(hostPart);
bash: syntax error near unexpected token `hostPart'

stepa@Stepan MINGW64 ~/L2_base (main)
$   }
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   let networkStr = network.join('.');
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let hostStr = host.join('.');
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   return [networkStr, hostStr];
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$ }function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: let: =: syntax error: operand expected (error token is "=")
bash: let: =: syntax error: operand expected (error token is "=")
bash: syntax error near unexpected token `('
[1] 851
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]
[1] 857
bash: let: =: syntax error: operand expected (error token is "=")
[2] 858
/usr/bin/bash: line 46: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )
bash: syntax error near unexpected token `net'
bash: syntax error near unexpected token `hostPart'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[  const year = parseInt(yearStr);
[200~function whatCentury(yearStr)
bash: syntax error near unexpected token `('
  const century = Math.ceil(year / 100);
  const suffix = (century % 10 === 1 && century % 100 !== 11) ? 'st' :
                 (century % 10 === 2 && century % 100 !== 12) ? 'nd' :
                 (century % 10 === 3 && century % 100 !== 13) ? 'rd' : 'th';
  return century + suffix;
}
stepa@Stepan MINGW64 ~/L2_base (main)
$ {
>   const year = parseInt(yearStr);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   const century = Math.ceil(year / 100);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   const suffix = (century % 10 === 1 && century % 100 !== 11) ? 'st' :
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$                  (century % 10 === 2 && century % 100 !== 12) ? 'nd' :
bash: syntax error near unexpected token `?'

stepa@Stepan MINGW64 ~/L2_base (main)
$                  (century % 10 === 3 && century % 100 !== 13) ? 'rd' : 'th';
bash: syntax error near unexpected token `?'

stepa@Stepan MINGW64 ~/L2_base (main)
$   return century + suffix;
bash: return: century: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$ }function findMissing(list) {
  let step = (list[list.length - 1] - list[0]) / list.length;
  for (let i = 1; i < list.length; i++) {
    if (list[i] !== list[i - 1] + step) {
      return list[i - 1] + step;
    }
  }
}
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `{'
bash: return: list[i: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[  let i = 2;
[200~function primeFactors(n) {
bash: syntax error near unexpected token `('

  while (i <= n) {
    let count = 0;
    while (n % i === 0) {
      n /= i;
      count++;
    }
    if (count > 0) {
      result += count === 1 ? `(${i})` : `(${i}**${count})`;
    }
    i++;
  }

  return result;
}
stepa@Stepan MINGW64 ~/L2_base (main)
$   let result = ;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$   let i = 2;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$


stepa@Stepan MINGW64 ~/L2_base (main)
$   while (i = n)
>     let count = 0;
>     while (n % i === 0)
>       n /= i;
>       count++;
>
>     if (count  0)
>       result += count === 1 ? (i) : (i**count);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$     i++;
bash: i++: command not found

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   return result;
bash: return: result: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[[200~function ipv4Parser(ip, mask) {
bash: syntax error near unexpected token `('
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
stepa@Stepan MINGW64 ~/L2_base (main)
$   let ipParts = ip.split(.).map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let maskParts = mask.split(.).map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let network = ;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$   let host = ;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   for (let i = 0; i  4; i++)
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$     let net = ipPartsi  maskPartsi;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$     let hostPart = ipPartsi  (maskPartsi)  255;
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$     network.push(net);
bash: syntax error near unexpected token `net'

stepa@Stepan MINGW64 ~/L2_base (main)
$     host.push(hostPart);
bash: syntax error near unexpected token `hostPart'

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   let networkStr = network.join(.);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let hostStr = host.join(.);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   return networkStr, hostStr;
bash: return: networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^C

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z2.js function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: let: =: syntax error: operand expected (error token is "=")
bash: let: =: syntax error: operand expected (error token is "=")
bash: syntax error near unexpected token `('
[1] 1097
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]
[1] 1103
bash: let: =: syntax error: operand expected (error token is "=")
[2] 1104
/usr/bin/bash: line 114: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )
bash: syntax error near unexpected token `net'
bash: syntax error near unexpected token `hostPart'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^C

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z2.js
function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z3.js

stepa@Stepan MINGW64 ~
$ git clone https://github.com/Stepabara/L2_base.git
Cloning into 'L2_base'...
warning: You appear to have cloned an empty repository.

stepa@Stepan MINGW64 ~
$ cd /c/Users/user/L2_base
bash: cd: /c/Users/user/L2_base: No such file or directory

stepa@Stepan MINGW64 ~
$ cd /c/Users/stepa/L2_base

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z1.js
function hasTwoCubeSums(n) {
  let foundPairs = [];
  for (let i = 1; i <= Math.cbrt(n); i++) {
    for (let j = i + 1; j <= Math.cbrt(n); j++) {
      let sum = i ** 3 + j ** 3;
      if (sum === n) {
        foundPairs.push([i, j]);
      }
    }
  }
  for (let i = 0; i < foundPairs.length; i++) {
    for (let j = i + 1; j < foundPairs.length; j++) {
      let [a1, b1] = foundPairs[i];
      let [a2, b2] = foundPairs[j];

      let all = new Set([a1, b1, a2, b2]);
      if (all.size === 4) {
        return true;
      }
    }
  }
  return false;
}

stepa@Stepan MINGW64 ~/L2_base (main)
$ function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
bash: syntax error near unexpected token `{'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: let: =: syntax error: operand expected (error token is "=")
bash: let: =: syntax error: operand expected (error token is "=")
bash: syntax error near unexpected token `('
[1] 709
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]
[1] 715
bash: let: =: syntax error: operand expected (error token is "=")
[2] 716
/usr/bin/bash: line 13: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )
bash: syntax error near unexpected token `net'
bash: syntax error near unexpected token `hostPart'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[[200~function ipv4Parser(ip, mask) {
bash: syntax error near unexpected token `('
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
stepa@Stepan MINGW64 ~/L2_base (main)
$   let ipParts = ip.split('.').map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let maskParts = mask.split('.').map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let network = [];
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$   let host = [];
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   for (let i = 0; i < 4; i++) {
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$     let net = ipParts[i] & maskParts[i];
[1] 782
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]

stepa@Stepan MINGW64 ~/L2_base (main)
$     let hostPart = ipParts[i] & (~maskParts[i]) & 255;
[1] 788
bash: let: =: syntax error: operand expected (error token is "=")
[2] 789
/usr/bin/bash: line 30: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )

stepa@Stepan MINGW64 ~/L2_base (main)
$     network.push(net);
bash: syntax error near unexpected token `net'

stepa@Stepan MINGW64 ~/L2_base (main)
$     host.push(hostPart);
bash: syntax error near unexpected token `hostPart'

stepa@Stepan MINGW64 ~/L2_base (main)
$   }
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   let networkStr = network.join('.');
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let hostStr = host.join('.');
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   return [networkStr, hostStr];
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$ }function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: let: =: syntax error: operand expected (error token is "=")
bash: let: =: syntax error: operand expected (error token is "=")
bash: syntax error near unexpected token `('
[1] 851
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]
[1] 857
bash: let: =: syntax error: operand expected (error token is "=")
[2] 858
/usr/bin/bash: line 46: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )
bash: syntax error near unexpected token `net'
bash: syntax error near unexpected token `hostPart'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[  const year = parseInt(yearStr);
[200~function whatCentury(yearStr)
bash: syntax error near unexpected token `('
  const century = Math.ceil(year / 100);
  const suffix = (century % 10 === 1 && century % 100 !== 11) ? 'st' :
                 (century % 10 === 2 && century % 100 !== 12) ? 'nd' :
                 (century % 10 === 3 && century % 100 !== 13) ? 'rd' : 'th';
  return century + suffix;
}
stepa@Stepan MINGW64 ~/L2_base (main)
$ {
>   const year = parseInt(yearStr);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   const century = Math.ceil(year / 100);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   const suffix = (century % 10 === 1 && century % 100 !== 11) ? 'st' :
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$                  (century % 10 === 2 && century % 100 !== 12) ? 'nd' :
bash: syntax error near unexpected token `?'

stepa@Stepan MINGW64 ~/L2_base (main)
$                  (century % 10 === 3 && century % 100 !== 13) ? 'rd' : 'th';
bash: syntax error near unexpected token `?'

stepa@Stepan MINGW64 ~/L2_base (main)
$   return century + suffix;
bash: return: century: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$ }function findMissing(list) {
  let step = (list[list.length - 1] - list[0]) / list.length;
  for (let i = 1; i < list.length; i++) {
    if (list[i] !== list[i - 1] + step) {
      return list[i - 1] + step;
    }
  }
}
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `{'
bash: return: list[i: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[  let i = 2;
[200~function primeFactors(n) {
bash: syntax error near unexpected token `('

  while (i <= n) {
    let count = 0;
    while (n % i === 0) {
      n /= i;
      count++;
    }
    if (count > 0) {
      result += count === 1 ? `(${i})` : `(${i}**${count})`;
    }
    i++;
  }

  return result;
}
stepa@Stepan MINGW64 ~/L2_base (main)
$   let result = ;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$   let i = 2;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$


stepa@Stepan MINGW64 ~/L2_base (main)
$   while (i = n)
>     let count = 0;
>     while (n % i === 0)
>       n /= i;
>       count++;
>
>     if (count  0)
>       result += count === 1 ? (i) : (i**count);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$     i++;
bash: i++: command not found

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   return result;
bash: return: result: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^[[200~function ipv4Parser(ip, mask) {
bash: syntax error near unexpected token `('
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
stepa@Stepan MINGW64 ~/L2_base (main)
$   let ipParts = ip.split(.).map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let maskParts = mask.split(.).map(Number);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let network = ;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$   let host = ;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   for (let i = 0; i  4; i++)
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$     let net = ipPartsi  maskPartsi;
bash: let: =: syntax error: operand expected (error token is "=")

stepa@Stepan MINGW64 ~/L2_base (main)
$     let hostPart = ipPartsi  (maskPartsi)  255;
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$     network.push(net);
bash: syntax error near unexpected token `net'

stepa@Stepan MINGW64 ~/L2_base (main)
$     host.push(hostPart);
bash: syntax error near unexpected token `hostPart'

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$

stepa@Stepan MINGW64 ~/L2_base (main)
$   let networkStr = network.join(.);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   let hostStr = host.join(.);
bash: syntax error near unexpected token `('

stepa@Stepan MINGW64 ~/L2_base (main)
$   return networkStr, hostStr;
bash: return: networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^C

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z2.js function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: let: =: syntax error: operand expected (error token is "=")
bash: let: =: syntax error: operand expected (error token is "=")
bash: syntax error near unexpected token `('
[1] 1097
bash: let: =: syntax error: operand expected (error token is "=")
bash: maskParts[i]: command not found
[1]+  Exit 1                  let net = ipParts[i]
[1] 1103
bash: let: =: syntax error: operand expected (error token is "=")
[2] 1104
/usr/bin/bash: line 114: ~maskParts[i]: command not found
bash: 255: command not found
[1]   Exit 1                  let hostPart = ipParts[i]
[2]+  Exit 127                ( ~maskParts[i] )
bash: syntax error near unexpected token `net'
bash: syntax error near unexpected token `hostPart'
bash: syntax error near unexpected token `}'
bash: syntax error near unexpected token `('
bash: syntax error near unexpected token `('
bash: return: [networkStr,: numeric argument required
bash: return: can only `return' from a function or sourced script
bash: syntax error near unexpected token `}'

stepa@Stepan MINGW64 ~/L2_base (main)
$ ^C

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z2.js
function ipv4Parser(ip, mask) {
  let ipParts = ip.split('.').map(Number);
  let maskParts = mask.split('.').map(Number);
  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    let net = ipParts[i] & maskParts[i];
    let hostPart = ipParts[i] & (~maskParts[i]) & 255;
    network.push(net);
    host.push(hostPart);
  }

  let networkStr = network.join('.');
  let hostStr = host.join('.');
  return [networkStr, hostStr];
}

stepa@Stepan MINGW64 ~/L2_base (main)
$ cat > z3.js
function whatCentury(yearStr)
{
  const year = parseInt(yearStr);
  const century = Math.ceil(year / 100);
  const suffix = (century % 10 === 1 && century % 100 !== 11) ? 'st' :
                 (century % 10 === 2 && century % 100 !== 12) ? 'nd' :
                 (century % 10 === 3 && century % 100 !== 13) ? 'rd' : 'th';
  return century + suffix;
}
