const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-ucpt03Ax.js","./vendor-react-DzWBR8iR.js","./index-3_lfNsjj.css"])))=>i.map(i=>d[i]);
import{a2 as ge,a3 as be,a4 as Te,a5 as Ae,q as A,a6 as Be,J as Q,u as B,a7 as H,g as T,G as j,F as _,a8 as U,a9 as G,aa as W,ab as F,ac as Y,ad as ve,ae as Ee,i as P,Y as le,af as X,_ as ce,ag as Me,ah as ue,ai as Le,aj as Ie,ak as Re,b as ye,al as De,a as I,am as qe,an as ze,ao as Oe,ap as $e,aq as Ue,ar as Fe,as as Qe,at as He,au as Ge,av as We,aw as Ye,I as Ke,ax as Ve,ay as Xe,C as Je,az as se,aA as Ze,aB as en,aC as nn,aD as tn,aE as an,aF as rn,aG as K,aH as sn,H as on,aI as he}from"./index-ucpt03Ax.js";import{j as e,r as v}from"./vendor-react-DzWBR8iR.js";import{t as ln,r as cn,a as we,T as dn}from"./templates-BdL1a1lK.js";import{ImagePick as un}from"./companiesUI-BVS6pXlw.js";import{p as hn,a as mn}from"./photo-CjaDSfLQ.js";/**
 * @license lucide-react v1.74.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ce={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Ce.node;const pn=ge(Ce);/**
 * @license lucide-react v1.74.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};ke.node;const fn=ge(ke),je=n=>n.filter(r=>r.inStore!==!1),Ne=n=>{const r=new Map;for(const a of n){const s=a.category||"Products";r.set(s,[...r.get(s)||[],a])}return[...r.entries()]},_e=(n,r)=>r&&n.rate>0?A(n.rate)+(n.unit?" / "+n.unit:""):"Ask for price";function me(n,r){const a=n.storeShowPrice!==!1,s=[`*${n.name||"Our store"}*`,n.storeTagline||"",n.address||"",n.phone?`📞 ${n.phone}`:"",""];for(const[o,t]of Ne(je(r))){s.push(`*${o}*`);for(const l of t)s.push(`• ${l.name} — ${_e(l,a)}${l.stock<=0?" (out of stock)":""}`);s.push("")}return s.push(n.phone?`Order on WhatsApp: ${n.phone}`:"Message us to order."),s.filter((o,t,l)=>o!==""||l[t-1]!=="").join(`
`).trim()}const O=n=>be(n.storeWa||n.phone);function xn(n,r,a=""){const s=r.reduce((o,t)=>o+t.qty*t.rate,0);return[`*New order — ${n.name||"Store"}*`,a?`From: ${a}`:"","",...r.map((o,t)=>`${t+1}. ${o.name} × ${o.qty}${o.rate>0?` = ${A(o.qty*o.rate)}`:""}`),s>0?`
*Total: ${A(s)}*`:"","","Please confirm availability and delivery."].filter((o,t,l)=>o!==""||l[t-1]!==""&&t>0).join(`
`).trim()}const gn=(n,r,a="")=>`https://wa.me/${O(n)?"91"+O(n):""}?text=${encodeURIComponent(xn(n,r,a))}`;function bn(n,r){const a=new(Te())({unit:"mm",format:"a4"}),s=210,o=12,t=n.storeShowPrice!==!1,l=(s-2*o-6)/2;let c=16;try{const d=n.logo||Ae;a.addImage(d,/image\/jpe?g/.test(d)?"JPEG":"PNG",o,9,14,14)}catch{}a.setFont("helvetica","bold").setFontSize(20).text(n.name||"Our store",o+18,c),c+=7,a.setFont("helvetica","normal").setFontSize(10);for(const d of[n.storeTagline,n.storeWelcome,n.address,n.phone&&"Ph: "+n.phone,n.storeHours&&"Hours: "+n.storeHours])d&&(a.text(a.splitTextToSize(d,s-2*o)[0],o,c),c+=5);c+=3;for(const[d,m]of Ne(je(r))){c>250&&(a.addPage(),c=16),a.setFillColor(238,244,255).rect(o,c-4.5,s-2*o,7,"F").setFont("helvetica","bold").setFontSize(11).text(d,o+2,c),c+=6;for(let p=0;p<m.length;p+=2)c>232&&(a.addPage(),c=16),m.slice(p,p+2).forEach((g,y)=>{const b=o+y*(l+6);if(a.setDrawColor(226,232,240).roundedRect(b,c,l,48,2,2),g.photo)try{a.addImage(g.photo,"JPEG",b+2,c+2,26,26)}catch{}else a.setFillColor(241,245,249).rect(b+2,c+2,26,26,"F");a.setFont("helvetica","bold").setFontSize(10).setTextColor(15,23,42).text(a.splitTextToSize(g.name,l-34).slice(0,2),b+31,c+7),a.setFont("helvetica","normal").setFontSize(8.5).setTextColor(100,116,139).text(a.splitTextToSize(g.description||"",l-34).slice(0,3),b+31,c+17),a.setFont("helvetica","bold").setFontSize(11).setTextColor(37,99,235).text(_e(g,t)+(g.stock<=0?"  (out of stock)":""),b+3,c+35),O(n),a.setFillColor(37,211,102).roundedRect(b+3,c+38,l-6,7,1.5,1.5,"F"),a.setFontSize(9).setTextColor(255,255,255).text("Order on WhatsApp",b+l/2,c+43,{align:"center"}),a.link(b+3,c+38,l-6,7,{url:gn(n,[{name:g.name,qty:1,rate:t?g.rate:0}])}),a.setTextColor(0)}),c+=52;c+=2}return a}const vn=`//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\\u0020width="';
      img += size;
      img += '"';
      img += '\\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
`,pe=n=>JSON.stringify(n).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");function yn(n,r,a={}){var d,m;const s=be(r.whatsappNo||n.phone),o=/^[\w.\-_]{2,}@[A-Za-z]{2,}$/.test((n.upi||"").trim()),t=r.payUpi!==!1&&o,l=r.payBank!==!1&&!!n.acNo,c=r.payCod!==!1||!t&&!l;return{name:n.name||"Our store",tag:r.storeTagline,welcome:r.welcomeMsg,hours:r.businessHours,phone:n.phone||"",addr:[n.address,n.city].filter(Boolean).join(", "),insta:r.instagramUrl,fb:r.facebookUrl,web:r.websiteUrl,yt:r.youtubeUrl,wa:s,color:Be(r.theme),logo:n.logo||"",banner:r.bannerImage||((d=r.bannerImages)==null?void 0:d[0])||"",ann:r.showAnnouncement?r.announcementText:"",price:r.showPrices!==!1,cart:r.enableCart!==!1,askName:!!r.requireCustomerName,confirm:r.orderConfirmMsg,cur:r.currency||"₹",upi:t?n.upi.trim():"",cod:c,bank:l?{n:n.bankName||"",h:n.name||"",a:n.acNo,i:n.ifsc||""}:null,wacat:a.waCatalog||"",single:!!((m=a.only)!=null&&m.length)}}function wn(n,r={}){return n.filter(a=>(!r.only||r.only.includes(a.id))&&a.name).map(a=>({id:a.id,n:a.name,p:a.price,dp:a.discountPrice>0&&a.discountPrice<a.price?a.discountPrice:0,u:a.unit,c:a.category||"Products",d:a.shortDesc,ld:a.longDesc,im:a.images.slice(0,6),s:a.inStock?1:0,f:a.featured?1:0,m:a.minOrderQty&&a.minOrderQty>1?a.minOrderQty:1,sku:a.sku||"",url:a.productPageUrl||"",t:a.tags||[]}))}const Cn=`*{box-sizing:border-box}body{margin:0;font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#f4f6fb;color:#0f172a}a{color:inherit}header .chip{color:#0f172a;text-decoration:none}header{color:#fff;padding:22px 16px;text-align:center;background:var(--c)}h1{margin:6px 0 0;font-size:24px}header p{margin:4px 0 0;opacity:.92;font-size:14px}
main{max-width:980px;margin:auto;padding:12px}.bar{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.chip{padding:7px 14px;border-radius:99px;background:#fff;border:1px solid #e2e8f0;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}.chip.on{background:var(--c);color:#fff;border-color:var(--c)}
input,textarea,select{width:100%;padding:11px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:16px;background:#fff;margin-top:8px;font-family:inherit}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
.card{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px rgba(15,23,42,.08);display:flex;flex-direction:column}.card img,.ph{width:100%;aspect-ratio:1;object-fit:cover;background:#eef2f7;display:block;cursor:pointer}.ph{display:grid;place-items:center;font-size:34px}
.b{padding:10px;display:flex;flex-direction:column;gap:4px;flex:1}.nm{font-weight:700;font-size:14px;line-height:1.25;cursor:pointer}.pr{font-weight:800;color:var(--c)}.pr s{color:#94a3b8;font-weight:500;font-size:12px;margin-left:4px}.ds{font-size:12px;color:#64748b}.tag{display:inline-block;font-size:10px;font-weight:700;border-radius:6px;padding:2px 6px;background:#fef3c7;color:#92400e}
button{font-family:inherit}.btn{border:0;border-radius:10px;padding:11px 14px;font-weight:700;font-size:14px;cursor:pointer;background:var(--c);color:#fff;width:100%}.btn.alt{background:#fff;color:var(--c);border:1.5px solid var(--c)}.btn.wa{background:#16a34a}.btn:disabled{opacity:.5}.mt{margin-top:auto}.row{display:flex;gap:8px;align-items:center}
.q{width:34px;height:34px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;font-size:18px;cursor:pointer}.ov{position:fixed;inset:0;background:rgba(15,23,42,.55);display:none;align-items:flex-end;justify-content:center;z-index:50}.ov>div{background:#f8fafc;width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px}
@media(min-width:700px){.ov{align-items:center}.ov>div{border-radius:20px}}#cartbar{position:fixed;left:0;right:0;bottom:0;background:#0f172a;color:#fff;padding:12px 16px;display:none;align-items:center;justify-content:space-between;z-index:40}#cartbar button{width:auto;padding:10px 18px}
.thumbs{display:flex;gap:6px;margin-top:6px;overflow:auto}.thumbs img{width:54px;height:54px;object-fit:cover;border-radius:8px;border:2px solid transparent;cursor:pointer}.thumbs img.on{border-color:var(--c)}.big{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;background:#eef2f7}
.box{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px;margin-top:10px;font-size:14px}.pay{display:flex;gap:10px;align-items:flex-start;padding:10px;border:1.5px solid #e2e8f0;border-radius:12px;margin-top:8px;background:#fff;cursor:pointer}.pay.on{border-color:var(--c);background:#f0f9ff}.pay input{width:auto;margin:3px 0 0}
.k{color:#64748b;font-size:12px}.cp{border:0;background:#e2e8f0;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;margin-left:6px}.tot{display:flex;justify-content:space-between;font-weight:800;font-size:17px;margin-top:10px}.ok{text-align:center;padding:20px 8px}`,kn=String.raw`
var $=function(i){return document.getElementById(i)},esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var cart={},cat='All',q='',cur=null,qty=1,gi=0,pay=C.upi?'upi':C.bank?'bank':'cod',paid=false;
document.documentElement.style.setProperty('--c',C.color);
function inr(n){return C.cur+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})}
function eff(x){return x.dp||x.p}
function byId(id){for(var i=0;i<D.length;i++)if(D[i].id===id)return D[i];return null}
function priceHtml(x){if(!C.price||!(x.p>0))return '<span class="pr">Ask for price</span>';return '<span class="pr">'+inr(eff(x))+(x.u?'<span class="k"> / '+esc(x.u)+'</span>':'')+(x.dp?'<s>'+inr(x.p)+'</s>':'')+'</span>'}
function head(){var h='<div id="an" style="display:'+(C.ann?'block':'none')+';background:rgba(0,0,0,.28);color:#fff;font-size:12px;font-weight:600;padding:6px;margin:-22px -16px 14px">🔔 '+esc(C.ann)+'</div>';
 if(C.logo)h+='<img src="'+C.logo+'" style="width:64px;height:64px;border-radius:16px;background:#fff;object-fit:contain">';
 h+='<h1>'+esc(C.name)+'</h1>'+(C.tag?'<p>'+esc(C.tag)+'</p>':'')+(C.welcome?'<p>'+esc(C.welcome)+'</p>':'')+(C.hours?'<p>⏰ '+esc(C.hours)+'</p>':'');
 var L=[];if(C.phone)L.push('<a class="chip" href="tel:'+esc(C.phone)+'">📞 Call</a>');if(C.wa)L.push('<a class="chip" href="https://wa.me/91'+C.wa+'">💬 WhatsApp</a>');if(C.wacat)L.push('<a class="chip" href="'+esc(C.wacat)+'">🛍 WhatsApp catalogue</a>');if(C.insta)L.push('<a class="chip" href="'+(/^http/.test(C.insta)?esc(C.insta):'https://instagram.com/'+esc(C.insta.replace('@','')))+'">📷 Instagram</a>');if(C.fb)L.push('<a class="chip" href="'+esc(C.fb)+'">👍 Facebook</a>');if(C.web)L.push('<a class="chip" href="'+esc(/^http/.test(C.web)?C.web:'https://'+C.web)+'">🌐 Website</a>');if(C.addr)L.push('<a class="chip" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.addr)+'">📍 Map</a>');
 h+='<div class="row" style="justify-content:center;flex-wrap:wrap;margin-top:10px">'+L.join('')+'</div>';
 var el=document.querySelector('header');el.innerHTML=h;if(C.banner)el.style.background='linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url('+C.banner+') center/cover'}
function cats(){var s=['All'];D.forEach(function(x){if(s.indexOf(x.c)<0)s.push(x.c)});return s}
function draw(){if(C.single){return}
 $('chips').innerHTML=cats().length>2?cats().map(function(c){return '<span class="chip'+(c===cat?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'</span>'}).join(''):'';
 $('grid').innerHTML=D.filter(function(x){return(cat==='All'||x.c===cat)&&(!q||(x.n+' '+x.d+' '+x.t.join(' ')).toLowerCase().indexOf(q)>=0)}).sort(function(a,b){return b.f-a.f}).map(function(x){
 return '<div class="card">'+(x.im[0]?'<img src="'+x.im[0]+'" onclick="show(\''+x.id+'\')">':'<div class="ph" onclick="show(\''+x.id+'\')">📦</div>')+'<div class="b">'+(x.f?'<span class="tag">⭐ Featured</span>':'')+'<div class="nm" onclick="show(\''+x.id+'\')">'+esc(x.n)+'</div>'+priceHtml(x)+(x.d?'<div class="ds">'+esc(x.d.slice(0,70))+'</div>':'')+(x.s?(C.cart?'<button class="btn mt" onclick="add(\''+x.id+'\',1)">Add to cart</button>':'<button class="btn mt" onclick="show(\''+x.id+'\')">View</button>'):'<div class="ds mt" style="color:#dc2626;font-weight:700">Out of stock</div>')+'</div></div>'}).join('')||'<p class="k">No products found.</p>'}
function show(id){cur=byId(id);if(!cur)return;qty=cur.m;gi=0;detail();$('pd').style.display='flex'}
function detail(){var x=cur,h='<div class="row"><b style="flex:1;font-size:18px">'+esc(x.n)+'</b><button class="q" onclick="$(\'pd\').style.display=\'none\'">×</button></div>';
 h+=x.im.length?'<img class="big" src="'+x.im[gi]+'" style="margin-top:8px">'+(x.im.length>1?'<div class="thumbs">'+x.im.map(function(m,i){return '<img class="'+(i===gi?'on':'')+'" src="'+m+'" onclick="gi='+i+';detail()">'}).join('')+'</div>':''):'<div class="big ph" style="font-size:60px;display:grid;place-items:center">📦</div>';
 h+='<div style="margin-top:10px;font-size:20px">'+priceHtml(x)+'</div>'+(x.d?'<p>'+esc(x.d)+'</p>':'')+(x.ld?'<p class="ds" style="white-space:pre-wrap">'+esc(x.ld)+'</p>':'')+(x.sku?'<div class="k">Code: '+esc(x.sku)+'</div>':'')+(x.url?'<div><a href="'+esc(x.url)+'" style="color:var(--c)">More details ›</a></div>':'');
 if(x.s&&C.cart){h+='<div class="row" style="margin-top:12px"><button class="q" onclick="qty=Math.max(cur.m,qty-1);detail()">−</button><b style="min-width:30px;text-align:center">'+qty+'</b><button class="q" onclick="qty++;detail()">+</button><span class="k">'+(x.m>1?'Min '+x.m:'')+'</span></div><div class="row" style="margin-top:10px"><button class="btn alt" onclick="add(cur.id,qty);$(\'pd\').style.display=\'none\'">Add to cart</button><button class="btn" onclick="add(cur.id,qty);$(\'pd\').style.display=\'none\';openCart(true)">Buy now</button></div>'}
 else if(!x.s)h+='<p style="color:#dc2626;font-weight:700">Out of stock</p>';
 else if(C.wa)h+='<a class="btn wa" style="display:block;text-align:center;text-decoration:none;margin-top:12px" href="https://wa.me/91'+C.wa+'?text='+encodeURIComponent('Hi, I am interested in '+x.n)+'">💬 Enquire on WhatsApp</a>';
 $('pdc').innerHTML=h}
function add(id,k){var x=byId(id);if(!x||!x.s)return;cart[id]=(cart[id]||0)+k;if(cart[id]<x.m&&k>0)cart[id]=x.m;bar()}
function total(){var t=0;for(var i in cart)t+=cart[i]*eff(byId(i));return t}
function bar(){var n=0;for(var i in cart)n+=cart[i];$('cartbar').style.display=n&&C.cart?'flex':'none';$('ct').textContent=n+' item'+(n>1?'s':'')+(C.price&&total()?' · '+inr(total()):'')}
function chg(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];bar();if(Object.keys(cart).length)openCart();else $('sheet').style.display='none'}
function openCart(go){var ids=Object.keys(cart);if(!ids.length)return;var t=total();
 var h='<div class="row"><b style="flex:1;font-size:18px">Your order</b><button class="q" onclick="$(\'sheet\').style.display=\'none\'">×</button></div>'+ids.map(function(i){var x=byId(i);return '<div class="row" style="margin-top:8px"><span style="flex:1">'+esc(x.n)+'<div class="k">'+(C.price?inr(eff(x))+' each':'')+'</div></span><button class="q" onclick="chg(\''+i+'\',-1)">−</button><b>'+cart[i]+'</b><button class="q" onclick="chg(\''+i+'\',1)">+</button></div>'}).join('')+(C.price?'<div class="tot"><span>Total</span><span>'+inr(t)+'</span></div>':'');
 h+='<input id="who" placeholder="Your name'+(C.askName?' *':'')+'" value="'+esc(prof('n'))+'"><input id="ph" inputmode="tel" placeholder="Mobile number *" value="'+esc(prof('p'))+'"><textarea id="ad" rows="2" placeholder="Delivery address">'+esc(prof('a'))+'</textarea><input id="nt" placeholder="Note (optional)">';
 if(C.price&&t>0){h+='<div class="k" style="margin-top:12px;font-weight:700">PAYMENT</div>';
  if(C.upi)h+='<label class="pay'+(pay==='upi'?' on':'')+'" onclick="setPay(\'upi\')"><input type="radio" name="pm" '+(pay==='upi'?'checked':'')+'><span><b>Pay now by UPI</b><div class="k">GPay, PhonePe, Paytm, any UPI app</div></span></label>';
  if(C.bank)h+='<label class="pay'+(pay==='bank'?' on':'')+'" onclick="setPay(\'bank\')"><input type="radio" name="pm" '+(pay==='bank'?'checked':'')+'><span><b>Bank transfer (NEFT / IMPS)</b><div class="k">Account details shown below</div></span></label>';
  if(C.cod)h+='<label class="pay'+(pay==='cod'?' on':'')+'" onclick="setPay(\'cod\')"><input type="radio" name="pm" '+(pay==='cod'?'checked':'')+'><span><b>Cash on delivery</b><div class="k">Pay when you receive your order</div></span></label>';
  if(pay==='upi')h+=upiBox(t);if(pay==='bank')h+=bankBox()}
 h+='<button class="btn wa" style="margin-top:14px" onclick="place()">💬 Place order on WhatsApp</button><div class="k" style="margin-top:6px;text-align:center">Your order opens in WhatsApp — press Send to place it.</div>';
 $('lines').innerHTML=h;$('sheet').style.display='flex'}
function prof(k){try{return JSON.parse(localStorage.getItem('bkcust')||'{}')[k]||''}catch(e){return ''}}
function setPay(p){keep();pay=p;paid=false;openCart()}
function keep(){try{localStorage.setItem('bkcust',JSON.stringify({n:$('who')?$('who').value:'',p:$('ph')?$('ph').value:'',a:$('ad')?$('ad').value:''}))}catch(e){}}
function upiLink(t,id){return 'upi://pay?pa='+encodeURIComponent(C.upi)+'&pn='+encodeURIComponent(C.name)+'&am='+t.toFixed(2)+'&cu=INR&tn='+encodeURIComponent('Order '+id)}
function qrImg(s){try{var o=qrcode(0,'M');o.addData(s);o.make();return o.createDataURL(5,2)}catch(e){return ''}}
var oid=null;function orderId(){if(!oid)oid='BK'+Date.now().toString(36).toUpperCase().slice(-6);return oid}
function upiBox(t){var l=upiLink(t,orderId());return '<div class="box" style="text-align:center"><div class="k">Pay <b>'+inr(t)+'</b> to '+esc(C.name)+'</div><a class="btn" style="display:block;text-decoration:none;margin-top:8px" href="'+l+'">Open my UPI app</a><div class="k" style="margin-top:8px">or scan this QR in any UPI app</div><img src="'+qrImg(l)+'" style="width:180px;height:180px;margin-top:4px"><div class="k">UPI ID: <b>'+esc(C.upi)+'</b><button class="cp" onclick="cp(\''+esc(C.upi)+'\')">Copy</button></div><label class="row" style="justify-content:center;margin-top:8px;font-size:13px"><input type="checkbox" style="width:auto;margin:0" '+(paid?'checked':'')+' onchange="paid=this.checked;keep();"> I have paid</label><input id="utr" placeholder="UTR / transaction ID (optional)"></div>'}
function bankBox(){var b=C.bank;return '<div class="box"><div class="k">Send the amount to</div><div><b>'+esc(b.h)+'</b></div><div>'+esc(b.n)+'</div><div>A/c: <b>'+esc(b.a)+'</b><button class="cp" onclick="cp(\''+esc(b.a)+'\')">Copy</button></div>'+(b.i?'<div>IFSC: <b>'+esc(b.i)+'</b><button class="cp" onclick="cp(\''+esc(b.i)+'\')">Copy</button></div>':'')+'<input id="utr" placeholder="UTR / reference (optional)"></div>'}
function cp(s){try{navigator.clipboard.writeText(s)}catch(e){var t=document.createElement('textarea');t.value=s;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}}
function b64(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_')}
function place(){var nm=$('who').value.trim(),ph=$('ph').value.trim(),ad=$('ad').value.trim(),nt=$('nt').value.trim();
 if(!/^(\+?91)?[6-9]\d{9}$/.test(ph.replace(/[\s-]/g,''))){alert('Please enter a valid 10-digit mobile number');return}if(C.askName&&!nm){alert('Please enter your name');return}
 keep();var id=orderId(),t=total(),L=[],B=[];Object.keys(cart).forEach(function(i,k){var x=byId(i);L.push((k+1)+'. '+x.n+' × '+cart[i]+(C.price?' = '+inr(cart[i]*eff(x)):''));B.push({n:x.n,q:cart[i],r:eff(x),i:x.id})});
 var utr=$('utr')?$('utr').value.trim():'',pm=!C.price||!t?'To be confirmed':pay==='upi'?(paid?'UPI — paid'+(utr?' (UTR '+utr+')':''):'UPI — payment pending'):pay==='bank'?'Bank transfer'+(utr?' — ref '+utr:' — payment pending'):'Cash on delivery';
 var D2='━━━━━━━━━━━━━━',m='*New order '+id+'*\n'+C.name+'\n'+D2+'\n*Customer*\n'+(nm?'Name: '+nm+'\n':'')+'Mobile: '+ph+(ad?'\nAddress: '+ad:'')+'\n'+D2+'\n*Items*\n'+L.join('\n')+(C.price&&t?'\n'+D2+'\n*Total: '+inr(t)+'*':'')+'\n*Payment: '+pm+'*'+(nt?'\nNote: '+nt:'')+'\n'+D2+'\nThank you for ordering with '+C.name+'.';
 if(!C.wa){cp(m);alert('Order copied — paste it to the shop on WhatsApp.');return}
 window.open('https://wa.me/91'+C.wa+'?text='+encodeURIComponent(m),'_blank');
 $('lines').innerHTML='<div class="ok"><div style="font-size:44px">✅</div><b style="font-size:18px">Order '+id+' ready</b><p>'+esc(C.confirm||'Press Send in WhatsApp to place your order.')+'</p></div>';cart={};oid=null;bar()}
$('chips').onclick=function(e){var c=e.target.getAttribute('data-c');if(c){cat=c;draw()}};$('q').oninput=function(){q=this.value.toLowerCase();draw()};
head();if(C.single){$('q').style.display='none';$('chips').style.display='none';show(D[0]&&D[0].id)}else draw();bar();`;function jn(n,r,a,s={}){const o=yn(n,a,s),t=wn(r,s),l=vn.replace(/<\/script/gi,"<\\/script");return`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${(o.name||"Store").replace(/[<>&]/g,"")}</title><style>${Cn}</style></head><body><header></header><main><input id="q" placeholder="🔍 Search products"><div class="bar" id="chips"></div><div class="grid" id="grid"></div></main><div style="height:70px"></div>
<div id="cartbar"><b id="ct"></b><button class="btn" onclick="openCart()">View cart</button></div>
<div class="ov" id="pd" onclick="if(event.target===this)this.style.display='none'"><div id="pdc"></div></div><div class="ov" id="sheet" onclick="if(event.target===this)this.style.display='none'"><div id="lines"></div></div>
<script>${l}<\/script><script>var C=${pe(o)},D=${pe(t)};${kn}<\/script></body></html>`}const J=n=>n.name.trim().slice(0,100),Se=n=>[n.shortDesc,n.longDesc,n.sku?`Code: ${n.sku}`:"",n.productPageUrl].map(r=>(r||"").trim()).filter(Boolean).join(`
`).slice(0,5e3),ie=n=>n.discountPrice>0&&n.discountPrice<n.price?n.discountPrice:n.price;function oe(n,r=!0){return[J(n),r&&ie(n)>0?`₹${ie(n)}${n.discountPrice>0&&n.discountPrice<n.price?` (was ₹${n.price})`:""}`:"",Se(n)].filter(Boolean).join(`
`)}const Nn=(n,r,a=!0)=>[`*${r||"Our catalogue"}*`,"",...n.map((s,o)=>`${o+1}. ${oe(s,a).replace(/\n/g," — ")}`)].join(`
`),_n=n=>{const r=String(n??"");return/[",\n\r]/.test(r)?'"'+r.replace(/"/g,'""')+'"':r};function Sn(n,r,a=""){const s=["id","title","description","availability","condition","price","link","image_link","brand"],o=n.filter(t=>t.name.trim()).map(t=>[t.id,J(t),Se(t)||J(t),t.inStock?"in stock":"out of stock","new",`${ie(t).toFixed(2)} INR`,t.productPageUrl||a,/^https?:\/\//.test(t.images[0]||"")?t.images[0]:"",r]);return[s,...o].map(t=>t.map(_n).join(",")).join(`\r
`)+`\r
`}const fe=n=>{const r=/^data:image\/(\w+);base64,(.+)$/.exec(n);return r?{ext:r[1]==="jpeg"?"jpg":r[1],b64:r[2]}:null};function Pn({open:n,onClose:r,html:a}){return e.jsxs(Q,{open:n,onClose:r,title:"Customer view",children:[e.jsx("p",{className:"text-xs text-slate-500 mb-2",children:"This is the page your customer opens. Try adding to the cart and checking out — the order opens in WhatsApp (to your own number) and nothing is saved here."}),n&&e.jsx("iframe",{title:"Customer view",srcDoc:a,sandbox:"allow-scripts allow-popups allow-same-origin allow-forms",className:"w-full rounded-xl border border-slate-200 bg-white",style:{height:"68vh"}})]})}const ae=n=>n.replace(/[^\w]+/g,"_").slice(0,40)||"item",re=async n=>{try{return await navigator.clipboard.writeText(n),!0}catch{return!1}};function Tn({open:n,onClose:r,products:a}){var C;const s=B(),o=s.business,[t,l]=v.useState(""),[c,d]=v.useState(o.waCatalog||""),m=H.isNativePlatform(),p=((C=s.store)==null?void 0:C.settings.showPrices)!==!1,g=async(f,i,x)=>{if(!m){l("Sharing pictures works in the Android / iOS app.");return}const N=[];for(const S of x)N.push((await G.writeFile({path:S.name,data:S.data,directory:W.Cache,...S.enc?{encoding:"utf8"}:{}})).uri);await F.share({title:f,text:i,files:N,dialogTitle:"Send to WhatsApp Business"})},y=f=>f().catch(i=>{/cancel/i.test(String(i==null?void 0:i.message))||l(String((i==null?void 0:i.message)||i))}),b=f=>y(async()=>{const i=fe(f.images[0]||""),x=oe(f,p);await re(x),i?await g(J(f),x,[{name:`${ae(f.name)}.${i.ext}`,data:i.b64}]):l("Details copied — this product has no picture yet.")}),w=()=>y(async()=>{const f=a.map(x=>({p:x,img:fe(x.images[0]||"")})).filter(x=>x.img).slice(0,30).map(x=>({name:`${ae(x.p.name)}.${x.img.ext}`,data:x.img.b64})),i=Nn(a,o.name,p);await re(i),f.length?await g("Catalogue",i,f):l("Catalogue text copied.")}),h=()=>y(async()=>{const f=Sn(a,o.name,o.waCatalog||""),i=`${ae(o.name||"shop")}_catalogue.csv`;if(m){const x=await G.writeFile({path:i,data:f,directory:W.Cache,encoding:"utf8"});await F.share({title:i,url:x.uri})}else{const x=URL.createObjectURL(new Blob([f],{type:"text/csv"})),N=document.createElement("a");N.href=x,N.download=i,N.click(),setTimeout(()=>URL.revokeObjectURL(x),2e3),l("CSV downloaded.")}});return e.jsx(Q,{open:n,onClose:r,title:"WhatsApp Business catalogue",children:e.jsxs("div",{className:"space-y-3",children:[e.jsxs(T,{className:"p-3 text-sm text-slate-600 space-y-1",children:[e.jsx("b",{className:"text-slate-800",children:"How it works"}),e.jsx("p",{children:"WhatsApp does not let any app add products to a shop's catalogue directly. Here is the quickest way:"}),e.jsxs("ol",{className:"list-decimal ml-5 space-y-0.5",children:[e.jsxs("li",{children:["Tap ",e.jsx("b",{children:"Send pictures + details"})," and choose ",e.jsx("b",{children:"WhatsApp Business"})," (any chat — e.g. Message yourself)."]}),e.jsxs("li",{children:["In WhatsApp Business open ",e.jsx("b",{children:"Catalogue → Add product"}),", pick the picture and paste the details (they are already copied)."]})]})]}),e.jsxs(j,{className:"w-full",onClick:w,children:["📤 Send all pictures + details (",a.filter(f=>f.images[0]).length," pictures)"]}),e.jsx(j,{kind:"soft",className:"w-full",onClick:h,children:"📑 Meta Commerce Manager file (CSV)"}),e.jsx("p",{className:"text-[11px] text-slate-400",children:"The CSV is for shops whose catalogue is managed in Meta Commerce Manager: it imports the products; picture links must be web addresses, so add them there."}),e.jsx(_,{label:"Your WhatsApp catalogue link (optional)",value:c,placeholder:"https://wa.me/c/91XXXXXXXXXX",onChange:f=>{d(f.target.value),U({...o,waCatalog:f.target.value.trim()||void 0})}}),e.jsx("p",{className:"text-[11px] text-slate-400",children:"In WhatsApp Business: Catalogue → ⋯ → Share catalogue → Copy link. It then shows as a button on your store page."}),t&&e.jsx("p",{className:"text-sm font-semibold text-brand-700",children:t}),e.jsx("div",{className:"space-y-1.5",children:a.length===0?e.jsx("p",{className:"text-sm text-slate-400",children:"Add products in the Edit tab first."}):a.map(f=>e.jsxs("div",{className:"flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2",children:[e.jsx("span",{className:"w-10 h-10 rounded-lg bg-slate-100 overflow-hidden grid place-items-center shrink-0",children:f.images[0]?e.jsx("img",{src:f.images[0],alt:"",className:"w-full h-full object-cover"}):"📦"}),e.jsx("span",{className:"flex-1 min-w-0 truncate text-sm font-semibold",children:f.name}),e.jsx("button",{className:"text-xs font-bold text-brand-700 px-2 py-1.5",onClick:async()=>l(await re(oe(f,p))?`Details of ${f.name} copied.`:"Could not copy."),children:"Copy"}),e.jsx("button",{className:"text-xs font-bold text-emerald-700 px-2 py-1.5",onClick:()=>b(f),children:"Send"})]},f.id))})]})})}const L=({label:n,on:r,set:a})=>e.jsxs("label",{className:"flex items-center gap-2 text-sm",children:[e.jsx("input",{type:"checkbox",checked:r,onChange:s=>a(s.target.checked)}),n]});function An({p:n,onEdit:r,onClose:a}){const s=n.discountPrice>0&&n.discountPrice<n.price;return e.jsx(Q,{open:!0,onClose:a,title:n.name,children:e.jsxs("div",{className:"space-y-3","data-testid":"product-view",children:[n.images.length>0?e.jsx("div",{className:"flex overflow-x-auto snap-x snap-mandatory gap-2 -mx-1 px-1",children:n.images.map((o,t)=>e.jsx("img",{src:o,alt:"",className:"snap-center shrink-0 w-full max-w-sm aspect-square rounded-2xl object-cover border border-slate-200"},t))}):e.jsx("div",{className:"aspect-square max-w-sm rounded-2xl bg-slate-100 grid place-items-center text-6xl",children:"📦"}),n.images.length>1&&e.jsxs("div",{className:"text-xs text-slate-400",children:[n.images.length," pictures — swipe"]}),e.jsx("div",{className:"text-xl font-extrabold",children:n.name}),e.jsxs("div",{className:"flex items-baseline gap-2",children:[e.jsx("span",{className:"text-2xl font-extrabold text-brand-700",children:A(s?n.discountPrice:n.price)}),s&&e.jsx("s",{className:"text-slate-400",children:A(n.price)}),s&&e.jsxs("span",{className:"text-xs font-bold text-emerald-600",children:[Math.round((1-n.discountPrice/n.price)*100),"% off"]})]}),e.jsxs("div",{className:"flex gap-2 text-xs",children:[e.jsx("span",{className:"px-2 py-0.5 rounded-full font-bold "+(n.inStock?"bg-emerald-50 text-emerald-700":"bg-slate-100 text-slate-500"),children:n.inStock?"In stock":"Out of stock"}),e.jsx("span",{className:"px-2 py-0.5 rounded-full bg-slate-100 text-slate-600",children:n.category}),n.sku&&e.jsxs("span",{className:"px-2 py-0.5 rounded-full bg-slate-100 text-slate-600",children:["SKU ",n.sku]})]}),n.shortDesc&&e.jsx("p",{className:"text-sm text-slate-700 whitespace-pre-line",children:n.shortDesc}),n.longDesc&&e.jsx("p",{className:"text-sm text-slate-500 whitespace-pre-line",children:n.longDesc}),e.jsxs("div",{className:"flex gap-2",children:[n.productPageUrl&&e.jsx("a",{href:n.productPageUrl,target:"_blank",rel:"noreferrer",className:"flex-1 text-center rounded-xl border border-slate-200 py-2.5 text-sm font-semibold",children:"Open on website ↗"}),e.jsx(j,{className:"flex-1",onClick:r,children:"Edit"})]})]})})}function Bn(){const n=B(),r=Y(n),a=(n.store??ve(n)).items,[s,o]=v.useState(""),[t,l]=v.useState(null),[c,d]=v.useState(null),[m,p]=v.useState(!1),[g,y]=v.useState(""),b=a.filter(i=>!s||(i.name+" "+i.category+" "+(i.tags||[]).join(" ")).toLowerCase().includes(s.toLowerCase())),w=n.items.filter(i=>!a.some(x=>x.id===i.id)),h=i=>{for(const x of n.items.filter(N=>i.includes(N.id)))X(N=>ue(N,Le(x)));p(!1),y(`${i.length} product(s) added.`)},C=()=>{if(t){if(!t.name.trim()){y("Give the product a name.");return}X(i=>ue(i,{...t,name:t.name.trim()})),l(null),y("")}},f=i=>l(x=>x&&{...x,...i});return e.jsxs("div",{className:"space-y-2",children:[c&&e.jsx(An,{p:c,onClose:()=>d(null),onEdit:()=>{const i=c;d(null),l({...i,images:[...i.images],tags:[...i.tags||[]]})}}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("b",{className:"flex-1",children:["Products (",a.length,")"]}),e.jsx(j,{kind:"soft",onClick:()=>l(Ee()),children:"＋ New"}),w.length>0&&e.jsxs(j,{kind:"ghost",onClick:()=>p(!0),children:["From my items (",w.length,")"]})]}),e.jsx("input",{value:s,onChange:i=>o(i.target.value),placeholder:"Search products",className:"w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[16px]","aria-label":"Search products"}),g&&e.jsx("p",{className:"text-sm text-brand-700 font-semibold",children:g}),a.length===0?e.jsx(T,{className:"p-6 text-center text-slate-400",children:"No products yet. Tap ＋ New, or add your items."}):b.map(i=>e.jsx("button",{className:"w-full text-left",onClick:()=>d(i),children:e.jsxs(T,{className:"p-2.5 flex items-center gap-3",children:[e.jsx("span",{className:"w-14 h-14 rounded-xl bg-slate-100 overflow-hidden grid place-items-center text-xl shrink-0",children:i.images[0]?e.jsx("img",{src:i.images[0],alt:"",className:"w-full h-full object-cover"}):"📦"}),e.jsxs("span",{className:"flex-1 min-w-0",children:[e.jsx("span",{className:"block font-semibold truncate",children:i.name}),e.jsxs("span",{className:"block text-xs text-slate-500",children:[A(i.discountPrice>0&&i.discountPrice<i.price?i.discountPrice:i.price),i.discountPrice>0&&i.discountPrice<i.price&&e.jsx("s",{className:"ml-1 text-slate-400",children:A(i.price)})," · ",i.category,i.images.length>1?` · ${i.images.length} pics`:""]})]}),i.featured&&e.jsx("span",{children:"⭐"}),e.jsx("span",{className:P("text-[11px] font-bold px-2 py-1 rounded-full border",i.inStock?"bg-emerald-50 text-emerald-700 border-emerald-200":"bg-white text-slate-400 border-slate-200"),children:i.inStock?"In stock":"Out"})]})},i.id)),e.jsx(Q,{open:!!t,onClose:()=>l(null),title:t&&a.some(i=>i.id===t.id)?"Edit product":"New product",onSave:C,saveDisabled:!(t!=null&&t.name.trim()),children:t&&e.jsxs("div",{className:"space-y-3",children:[e.jsx(_,{label:"Name",value:t.name,onChange:i=>f({name:i.target.value})}),e.jsx(_,{label:"Short description",value:t.shortDesc,onChange:i=>f({shortDesc:i.target.value})}),e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:"Full description"}),e.jsx("textarea",{rows:3,value:t.longDesc,onChange:i=>f({longDesc:i.target.value}),className:"w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-[16px]"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(_,{label:"Price ₹",inputMode:"decimal",value:t.price?String(t.price):"",onChange:i=>f({price:Number(i.target.value.replace(/[^\d.]/g,""))||0})}),e.jsx(_,{label:"Offer price ₹ (optional)",inputMode:"decimal",value:t.discountPrice?String(t.discountPrice):"",onChange:i=>f({discountPrice:Number(i.target.value.replace(/[^\d.]/g,""))||0})})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(_,{label:"Category",value:t.category,onChange:i=>f({category:i.target.value})}),e.jsx(_,{label:"Unit",value:t.unit,onChange:i=>f({unit:i.target.value})})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(_,{label:"Stock quantity",inputMode:"decimal",value:t.stockQty?String(t.stockQty):"",onChange:i=>f({stockQty:Number(i.target.value.replace(/[^\d.]/g,""))||0})}),e.jsx(_,{label:"Min order qty",inputMode:"decimal",value:t.minOrderQty?String(t.minOrderQty):"",onChange:i=>f({minOrderQty:Number(i.target.value.replace(/[^\d.]/g,""))||1})})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(_,{label:"SKU / code",value:t.sku||"",onChange:i=>f({sku:i.target.value})}),e.jsx(_,{label:"Product page link",value:t.productPageUrl||"",onChange:i=>f({productPageUrl:i.target.value})})]}),e.jsx(_,{label:"Tags (comma separated)",value:(t.tags||[]).join(", "),onChange:i=>f({tags:i.target.value.split(",").map(x=>x.trim()).filter(Boolean)})}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx(L,{label:"In stock",on:t.inStock,set:i=>f({inStock:i})}),e.jsx(L,{label:"⭐ Featured",on:t.featured,set:i=>f({featured:i})})]}),e.jsxs("div",{children:[e.jsx("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:"How a customer sees it"}),e.jsxs("div",{className:"w-44 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm",children:[e.jsx("div",{className:"aspect-square bg-slate-100 grid place-items-center text-4xl",children:t.images[0]?e.jsx("img",{src:t.images[0],alt:"",className:"w-full h-full object-cover"}):"📦"}),e.jsxs("div",{className:"p-2.5",children:[e.jsx("div",{className:"font-bold text-sm truncate",children:t.name||"Product name"}),e.jsx("div",{className:"text-xs text-slate-500 truncate",children:t.shortDesc||"Short description"}),e.jsxs("div",{className:"mt-1 font-extrabold text-sm",children:[A(t.discountPrice>0&&t.discountPrice<t.price?t.discountPrice:t.price),t.discountPrice>0&&t.discountPrice<t.price&&e.jsx("s",{className:"ml-1.5 text-xs font-normal text-slate-400",children:A(t.price)})]}),e.jsx("div",{className:"mt-1 text-[11px] font-bold "+(t.inStock?"text-emerald-600":"text-slate-400"),children:t.inStock?"In stock":"Out of stock"})]})]})]}),e.jsxs("div",{children:[e.jsxs("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:["Pictures (",t.images.length,") — the first one is the main picture"]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[t.images.map((i,x)=>e.jsxs("div",{className:"relative",children:[e.jsx("img",{src:i,alt:"",className:"w-20 h-20 rounded-lg object-cover border border-slate-200"}),e.jsx("button",{onClick:()=>f({images:t.images.filter((N,S)=>S!==x)}),"aria-label":"Remove picture",className:"absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-600 text-white text-xs leading-5",children:"×"}),x>0&&e.jsx("button",{onClick:()=>f({images:[i,...t.images.filter((N,S)=>S!==x)]}),"aria-label":"Make main",className:"absolute bottom-0.5 left-0.5 px-1 rounded bg-black/60 text-white text-[10px]",children:"main"})]},x)),e.jsxs("button",{onClick:async()=>{const i=await hn(900,6-t.images.length);i.length&&f({images:[...t.images,...i].slice(0,6)})},disabled:t.images.length>=6,className:"w-20 h-20 rounded-lg border border-dashed border-slate-300 text-xs text-slate-500 disabled:opacity-40",children:["➕",e.jsx("br",{}),"Pictures"]})]})]}),a.some(i=>i.id===t.id)&&e.jsx(j,{kind:"ghost",className:"w-full !text-rose-600",onClick:async()=>{await le(`Remove ${t.name} from the store? It is removed on the PC at the next sync.`)&&(X(i=>Re(i,t.id)),l(null))},children:"🗑 Remove from store"})]})}),e.jsx(Q,{open:m,onClose:()=>p(!1),title:"Add from my items",children:e.jsx("div",{className:"space-y-2",children:w.length===0?e.jsx("p",{className:"text-slate-400 text-sm",children:"All your items are already in the store."}):e.jsxs(e.Fragment,{children:[e.jsxs(j,{className:"w-full",onClick:()=>h(w.map(i=>i.id)),children:["Add all ",w.length]}),w.map(i=>e.jsx("button",{className:"w-full text-left",onClick:()=>h([i.id]),children:e.jsxs(T,{className:"p-3 flex",children:[e.jsx("b",{className:"flex-1",children:i.name}),e.jsx("span",{children:A(i.rate)})]})},i.id))]})})}),e.jsx("span",{className:"hidden",children:r.items.length})]})}function En({s:n,set:r}){const a=B(),s=a.business,o=m=>ce(()=>import("./index-ucpt03Ax.js").then(p=>p.dA),__vite__mapDeps([0,1,2]),import.meta.url).then(p=>p.saveBusiness({...p.get().business,...m})),t=/^[\w.\-_]{2,}@[A-Za-z]{2,}$/.test((s.upi||"").trim()),l=n.payCod!==!1,c=n.payUpi!==!1,d=n.payBank!==!1;return e.jsxs("div",{className:"rounded-2xl border border-slate-200 p-3 space-y-2.5 bg-slate-50/60","data-testid":"store-payment-options",children:[e.jsxs("div",{children:[e.jsx("b",{className:"text-sm",children:"Payment options for customers"}),e.jsx("p",{className:"text-[11px] text-slate-400",children:"Choose what the customer sees at checkout. There is no payment gateway: UPI and bank money goes straight to you and the customer sends the order on WhatsApp."})]}),e.jsx(L,{label:"Cash on delivery — pay when the order arrives",on:l,set:m=>r({payCod:m})}),e.jsx(L,{label:"Pay now by UPI (GPay, PhonePe, Paytm… with a QR)",on:c,set:m=>r({payUpi:m})}),c&&e.jsxs("div",{children:[e.jsx(_,{label:"Your UPI ID",value:s.upi||"",placeholder:"shop@okbank",onChange:m=>o({upi:m.target.value.trim()})}),!t&&e.jsx("p",{className:"text-[11px] text-amber-700 mt-1",children:"Add a valid UPI ID (like name@bank) — until then customers will not see UPI."})]}),e.jsx(L,{label:"Bank transfer (NEFT / IMPS)",on:d,set:m=>r({payBank:m})}),d&&e.jsxs("div",{className:"space-y-2",children:[e.jsx(_,{label:"Account number",inputMode:"numeric",value:s.acNo||"",onChange:m=>o({acNo:m.target.value.replace(/\s/g,"")})}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(_,{label:"IFSC",value:s.ifsc||"",onChange:m=>o({ifsc:m.target.value.toUpperCase().trim()})}),e.jsx(_,{label:"Bank name",value:s.bankName||"",onChange:m=>o({bankName:m.target.value})})]}),!s.acNo&&e.jsx("p",{className:"text-[11px] text-amber-700",children:"Add the account number — until then customers will not see bank transfer."})]}),!l&&!(c&&t)&&!(d&&s.acNo)&&e.jsx("p",{className:"text-[11px] text-rose-600",children:"Nothing is available to the customer — cash on delivery will be shown."})]})}function Mn(){var t;const n=B(),r=Y(n).settings,a=l=>X(c=>Ie(c,l)),s=(l,c,d="",m)=>e.jsx(_,{label:c,value:String(r[l]??""),placeholder:d,inputMode:m,onChange:p=>a({[l]:p.target.value})}),o=(t=r.bannerImages)!=null&&t.length?r.bannerImages:r.bannerImage?[r.bannerImage]:[];return e.jsxs(T,{className:"p-4 space-y-3",children:[s("bannerText","Banner heading","Your shop name"),s("storeTagline","Store tagline","Quality products at best prices!"),s("welcomeMsg","Welcome message"),e.jsxs("div",{children:[e.jsxs("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:["Banner pictures (",o.length,") — the first is the main banner"]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[o.map((l,c)=>e.jsxs("div",{className:"relative",children:[e.jsx("img",{src:l,alt:"",className:"w-24 h-14 rounded-lg object-cover border border-slate-200"}),e.jsx("button",{"aria-label":"Remove banner",onClick:()=>{const d=o.filter((m,p)=>p!==c);a({bannerImages:d,bannerImage:d[0]||""})},className:"absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-600 text-white text-xs leading-5",children:"×"})]},c)),e.jsx("button",{onClick:async()=>{const l=await mn(1200);if(l){const c=[...o,l];a({bannerImages:c,bannerImage:c[0]})}},className:"w-24 h-14 rounded-lg border border-dashed border-slate-300 text-xs text-slate-500",children:"➕ Banner"})]})]}),e.jsx(un,{label:"Company logo",hint:"Same logo as on your bills",value:n.business.logo,onChange:l=>ce(()=>import("./index-ucpt03Ax.js").then(c=>c.dA),__vite__mapDeps([0,1,2]),import.meta.url).then(c=>c.saveBusiness({...c.get().business,logo:l}))}),s("announcementText","Announcement bar","Free delivery on orders above ₹500!"),e.jsx(L,{label:"Show the announcement bar",on:r.showAnnouncement,set:l=>a({showAnnouncement:l})}),s("whatsappNo","WhatsApp number for orders","10-digit mobile","tel"),s("businessHours","Business hours","Mon–Sat 10am–7pm"),s("instagramUrl","Instagram","@yourshop"),s("facebookUrl","Facebook","page link","url"),s("twitterUrl","X / Twitter","link","url"),s("youtubeUrl","YouTube","link","url"),s("websiteUrl","Website","https://","url"),e.jsxs("div",{children:[e.jsx("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:"Store theme"}),e.jsx("div",{className:"flex gap-2 flex-wrap",children:Me.map(l=>e.jsx("button",{onClick:()=>a({theme:l.id}),className:P("px-3 py-1.5 rounded-full text-xs font-bold border-2 text-white",r.theme===l.id?"border-slate-900":"border-transparent"),style:{background:l.primary},children:l.name},l.id))})]}),e.jsx(En,{s:r,set:a}),s("currency","Currency symbol","₹"),s("orderConfirmMsg","Order confirmation message"),e.jsxs("div",{className:"grid gap-1.5",children:[e.jsx(L,{label:"Show prices in the catalog",on:r.showPrices,set:l=>a({showPrices:l})}),e.jsx(L,{label:"Enable cart",on:r.enableCart,set:l=>a({enableCart:l})}),e.jsx(L,{label:"Ask the customer's name",on:r.requireCustomerName,set:l=>a({requireCustomerName:l})})]})]})}const z=(n,r,a)=>`${n}-${String(r).padStart(2,"0")}-${String(a).padStart(2,"0")}`;function $(n,r=ye()){const[a,s]=r.split("-").map(Number),o=(t,l)=>new Date(t,l,0).getDate();if(n==="month")return{from:z(a,s,1),to:r,label:`${z(a,s,1).slice(0,7)}`};if(n==="lastMonth"){const t=s===1?a-1:a,l=s===1?12:s-1;return{from:z(t,l,1),to:z(t,l,o(t,l)),label:z(t,l,1).slice(0,7)}}if(n==="quarter"){const t=Math.floor((s-1)/3)*3+1;return{from:z(a,t,1),to:r,label:`${a}-Q${Math.floor((s-1)/3)+1}`}}if(n==="fy"){const t=s>=4?a:a-1;return{from:z(t,4,1),to:r,label:`FY${t}-${String((t+1)%100).padStart(2,"0")}`}}return{from:"0000-00-00",to:r,label:"all"}}const Ln=n=>`"${String(n??"").replace(/"/g,'""')}"`,Z=(n,r)=>[n.join(","),...r.map(a=>a.map(Ln).join(","))].join(`
`),ee=(n,r,a)=>!n.cancelled&&n.date>=r&&n.date<=a,In=(n,r,a)=>Z(["Date","Invoice No","Party","GSTIN","Place of supply","Taxable","CGST","SGST","IGST","Round off","Total","Type"],n.invoices.filter(s=>(s.type==="sale"||s.type==="sale-return")&&ee(s,r,a)).sort((s,o)=>s.date.localeCompare(o.date)||s.createdAt-o.createdAt).map(s=>{const o=s.type==="sale"?1:-1;return[s.date,s.no,s.partyName||"Cash customer",s.partyGstin,s.placeState,o*s.taxable,o*s.cgst,o*s.sgst,o*s.igst,o*s.roundOff,o*s.total,(s.partyGstin?"B2B":"B2C")+(o<0?" credit note":"")]})),Rn=(n,r,a)=>Z(["Date","Bill No","Supplier","GSTIN","Taxable","CGST","SGST","IGST","Total"],n.invoices.filter(s=>(s.type==="purchase"||s.type==="purchase-return")&&ee(s,r,a)).sort((s,o)=>s.date.localeCompare(o.date)).map(s=>{const o=s.type==="purchase"?1:-1;return[s.date,s.no+(o<0?" (debit note)":""),s.partyName,s.partyGstin,o*s.taxable,o*s.cgst,o*s.sgst,o*s.igst,o*s.total]}));function Pe(n,r,a){const s=new Map;for(const c of n.invoices)if(!(!ee(c,r,a)||c.type==="estimate"||c.type==="challan"))for(const d of De(c)){const m=d.taxable,p=I(d.cgst+d.sgst+d.igst),g=s.get(d.rate)||{rate:d.rate,outTaxable:0,outTax:0,inTaxable:0,inTax:0},y=c.type==="sale-return"||c.type==="purchase-return"?-1:1;c.type==="sale"||c.type==="sale-return"?(g.outTaxable=I(g.outTaxable+y*m),g.outTax=I(g.outTax+y*p)):(g.inTaxable=I(g.inTaxable+y*m),g.inTax=I(g.inTax+y*p)),s.set(d.rate,g)}const o=[...s.values()].sort((c,d)=>c.rate-d.rate),t=I(o.reduce((c,d)=>c+d.outTax,0)),l=I(o.reduce((c,d)=>c+d.inTax,0));return{rows:o,outputTax:t,inputTax:l,net:I(t-l)}}const Dn=(n,r,a)=>{const s=Pe(n,r,a);return Z(["GST rate %","Sales taxable","Output tax","Purchase taxable","Input tax"],[...s.rows.map(o=>[o.rate,o.outTaxable,o.outTax,o.inTaxable,o.inTax]),["TOTAL","",s.outputTax,"",s.inputTax],["NET GST PAYABLE","",s.net,"",""]])},qn=n=>Z(["Party","Type","GSTIN","Phone","Balance","Dr/Cr"],n.parties.map(r=>{const a=qe(n,r);return[r.name,r.type,r.gstin,r.phone,Math.abs(a),a>=0?"Dr (receivable)":"Cr (payable)"]})),V=n=>n.replace(/[<>&"']/g,r=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&apos;"})[r]);function zn(n,r,a){const s=t=>{const l=t.type==="sale"||t.type==="sale-return",c=t.type==="sale-return"||t.type==="purchase-return",d=V(t.partyName||"Cash"),m=t.date.replace(/-/g,""),p=(w,h,C)=>`<ALLLEDGERENTRIES.LIST><LEDGERNAME>${V(w)}</LEDGERNAME><ISDEEMEDPOSITIVE>${C?"Yes":"No"}</ISDEEMEDPOSITIVE><AMOUNT>${(C?-1:1)*Math.abs(h)}</AMOUNT></ALLLEDGERENTRIES.LIST>`,g=t.type==="sale"?"Sales":t.type==="purchase"?"Purchase":t.type==="sale-return"?"Credit Note":"Debit Note",y=l!==c,b=[p(d,t.total,y),p(l?"Sales":"Purchase",t.taxable,!y)];return t.cgst&&b.push(p(l?"Output CGST":"Input CGST",t.cgst,!y)),t.sgst&&b.push(p(l?"Output SGST":"Input SGST",t.sgst,!y)),t.igst&&b.push(p(l?"Output IGST":"Input IGST",t.igst,!y)),t.roundOff&&b.push(p("Round Off",t.roundOff,!((y?1:-1)*t.roundOff>0))),`<TALLYMESSAGE xmlns:UDF="TallyUDF"><VOUCHER VCHTYPE="${g}" ACTION="Create"><DATE>${m}</DATE><VOUCHERTYPENAME>${g}</VOUCHERTYPENAME><VOUCHERNUMBER>${V(t.no)}</VOUCHERNUMBER><PARTYLEDGERNAME>${d}</PARTYLEDGERNAME><NARRATION>${V(t.note||"")}</NARRATION>${b.join("")}</VOUCHER></TALLYMESSAGE>`};return`<?xml version="1.0" encoding="UTF-8"?><ENVELOPE><HEADER><TALLYREQUEST>Import Data</TALLYREQUEST></HEADER><BODY><IMPORTDATA><REQUESTDESC><REPORTNAME>Vouchers</REPORTNAME></REQUESTDESC><REQUESTDATA>${n.invoices.filter(t=>ee(t,r,a)).sort((t,l)=>t.date.localeCompare(l.date)).map(s).join("")}</REQUESTDATA></IMPORTDATA></BODY></ENVELOPE>`}function On(n,r,a=ye()){const{from:s,to:o,label:t}=$(r,a),l=c=>`${(n.business.name||"shop").replace(/[^\w]+/g,"_")}_${c}_${t}`;return[{name:l("sales")+".csv",mime:"text/csv",text:In(n,s,o),label:"Sales register"},{name:l("purchases")+".csv",mime:"text/csv",text:Rn(n,s,o),label:"Purchase register"},{name:l("gst_summary")+".csv",mime:"text/csv",text:Dn(n,s,o),label:"GST summary (rate-wise)"},{name:l("party_balances")+".csv",mime:"text/csv",text:qn(n),label:"Party balances"},{name:l("vouchers")+".xml",mime:"text/xml",text:zn(n,s,o),label:"Accounting XML (vouchers)"}]}function $n(n){try{const r=JSON.parse(n),a=String(r.ip||""),s=Number(r.mobilePort),o=String(r.pin||"");return!/^\d{1,3}(\.\d{1,3}){3}$/.test(a)||!(s>0&&s<65536)||!/^\d{6}$/.test(o)?null:{addr:`${a}:${s}`,pin:o,hostName:String(r.hostName||"PC")}}catch{return null}}const xe=({size:n=40,className:r})=>e.jsx("img",{src:Xe,width:n,height:n,alt:"BizKhata",className:P("rounded-xl",r)});function Un({value:n,onPick:r}){const[a,s]=v.useState(""),o=v.useMemo(()=>dn.filter(t=>!t.hidden&&(!a||(t.name+t.badge).toLowerCase().includes(a.toLowerCase()))),[a]);return e.jsxs("div",{className:"space-y-2",children:[e.jsx("input",{value:a,onChange:t=>s(t.target.value),placeholder:"Search business type",className:"w-full rounded-xl border border-slate-200 px-3 py-3 bg-white"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:o.map(t=>e.jsxs("button",{onClick:()=>r(t.id),className:P("text-left rounded-2xl border p-3 bg-white",n===t.id?"border-brand-600 ring-2 ring-brand-500/30":"border-slate-200"),children:[e.jsx("div",{className:"text-2xl",children:t.icon}),e.jsx("div",{className:"text-sm font-semibold leading-tight mt-1",children:t.name}),e.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:t.items.length?`${t.items.length} sample items`:t.badge})]},t.id))})]})}const Fn=[{id:"billing",title:"GST Billing & Stock",text:"Tax invoices, POS counter, inventory & GSTR reports",Icon:He,bg:"#EFF6FF",fg:"#2563EB",ring:"border-brand-600 shadow-[0_8px_24px_-6px_rgba(37,99,235,0.28)]"},{id:"khata",title:"Udhaar Khata & BizCash",text:"Fast You Gave / You Got ledger, WhatsApp UPI reminders & daily galla",Icon:Ge,bg:"#ECFDF5",fg:"#059669",ring:"border-emerald-600 shadow-[0_8px_24px_-6px_rgba(5,150,105,0.26)]"},{id:"staff",title:"Staff Attendance & Salary",text:"1-tap P / A / Half-day attendance, advances & payslips",Icon:We,bg:"#FFFBEB",fg:"#D97706",ring:"border-amber-500 shadow-[0_8px_24px_-6px_rgba(217,119,6,0.24)]"}],Qn=[["Retail / Kiryana","kiryana"],["Pharmacy / Medical","medical-store"],["Printing / Signage","flex-signage"],["Manufacturing / Factory","manufacturing"],["Garments / Footwear","garments"],["Hardware / Electrical","hardware"],["Wholesale / Distributor","wholesale"],["Services / Freelancer","freelancer"]];function nt({onDone:n}){const r=B(),a=r.business,s=Ue().companies.length>1,[o,t]=v.useState(s?2:1),[l,c]=v.useState(Fe()),[d,m]=v.useState("default"),[p,g]=v.useState(!!a.gstin),[y,b]=v.useState(a.name),[w,h]=v.useState(a.gstin),C=p?Qe(w):null,f=i=>{const x=!i&&d==="dairy",N=i||x?"default":d,S=x?"khata":l;se(E=>({...we({...E,business:{...E.business,name:y.trim()||"My Shop",gstin:p?w.trim():"",...C?{state:C}:{}}},N,!0).data}));try{localStorage.setItem("bk_mobile_workspace",S),localStorage.setItem("bk_mobile_onboarded","1"),x&&localStorage.setItem("bk_first_tab","k-supply")}catch{}window.dispatchEvent(new Event("bk_ws")),n()};return o===1?e.jsxs("div",{className:"h-full flex flex-col p-5 safe-t",children:[e.jsxs("div",{className:"flex-1 overflow-auto",children:[e.jsxs("div",{className:"relative rounded-3xl bg-gradient-to-br from-slate-900 via-brand-700 to-indigo-700 text-white p-5 pt-6 text-center shadow-[0_16px_36px_-12px_rgba(37,99,235,0.45)] overflow-hidden",children:[e.jsxs("div",{className:"inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-[11px] font-bold tracking-wide mb-3",children:[e.jsx(pn,{size:13})," 100% OFFLINE · MADE FOR INDIA"]}),e.jsx("div",{className:"mx-auto w-16 h-16 rounded-2xl bg-white p-1.5 shadow-lg",children:e.jsx(xe,{size:52,className:"w-full h-full object-contain"})}),e.jsx("h1",{className:"text-2xl font-extrabold mt-3 tracking-tight",children:"Welcome to BizKhata"}),e.jsx("p",{className:"text-xs text-white/80 mt-1",children:"GST Billing, Udhaar Khata & Staff in one fast app"})]}),e.jsxs("div",{className:"flex items-center justify-between mt-5 mb-2.5 px-1",children:[e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-400",children:"Choose your starting workspace"}),e.jsx("span",{className:"whitespace-nowrap ml-2 text-[11px] font-bold text-brand-600 bg-brand-50 px-2.5 py-0.5 rounded-full",children:"Step 1 of 2"})]}),e.jsx("div",{className:"space-y-2.5",role:"radiogroup","aria-label":"How will you use BizKhata",children:Fn.map(i=>{const x=l===i.id;return e.jsxs("button",{role:"radio","aria-checked":x,onClick:()=>c(i.id),className:P("w-full text-left rounded-2xl border-2 bg-white p-3.5 flex items-center gap-3.5 bk-press transition-all",x?i.ring:"border-slate-200/80"),children:[e.jsx("span",{"data-tile":i.id,className:"w-12 h-12 rounded-2xl grid place-items-center shrink-0",style:{background:i.bg,color:i.fg},children:e.jsx(i.Icon,{size:25,strokeWidth:2.1})}),e.jsxs("span",{className:"flex-1 min-w-0",children:[e.jsx("b",{className:"block text-[15px] text-slate-900",children:i.title}),e.jsx("span",{className:"block text-xs text-slate-500 mt-0.5 leading-snug",children:i.text})]}),e.jsx("span",{className:P("w-6 h-6 rounded-full grid place-items-center shrink-0 transition-colors",x?"bg-brand-600 text-white":"border-2 border-slate-200"),children:x&&e.jsx(Ye,{size:14,strokeWidth:3})})]},i.id)})}),e.jsxs("p",{className:"text-xs text-slate-400 text-center mt-3.5 flex items-center justify-center gap-1",children:[e.jsx(fn,{size:12,className:"text-brand-500"})," You can switch between all 3 modes anytime from the top bar."]}),e.jsxs("label",{className:"block mt-3 text-center text-sm font-semibold text-brand-700 underline",children:["I already have a backup file",e.jsx("input",{type:"file",accept:"*/*",className:"hidden",onChange:i=>{var N;const x=(N=i.target.files)==null?void 0:N[0];i.target.value="",x&&x.text().then(async S=>{const{restoreFromText:E}=await ce(async()=>{const{restoreFromText:D}=await import("./index-ucpt03Ax.js").then(u=>u.dE);return{restoreFromText:D}},__vite__mapDeps([0,1,2]),import.meta.url),R=await E(S);R.ok?n():Ke(R.message)})}})]})]}),e.jsx(j,{className:"w-full mt-3",onClick:()=>t(2),children:"Continue →"}),e.jsx("button",{"data-testid":"i-am-staff",className:"w-full text-sm text-slate-500 py-3 safe-b",onClick:()=>{try{localStorage.setItem("bk_staff_mode","1")}catch{}location.reload()},children:"I am a staff member →"})]}):e.jsxs("div",{className:"h-full flex flex-col safe-t",children:[e.jsxs("div",{className:"flex-1 overflow-auto p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(xe,{size:36}),e.jsx("h1",{className:"text-xl font-extrabold flex-1",children:"Your shop"}),e.jsx("button",{className:"text-sm font-semibold text-slate-400",onClick:()=>f(!0),children:"Skip for now"})]}),e.jsx(_,{label:"Shop / business name *",value:y,placeholder:"Sharma Enterprises",onChange:i=>b(i.target.value),autoFocus:!0}),e.jsxs("div",{children:[e.jsx("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:"Your business type"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[...Qn,["Dairy / Milk & Tiffin Supply","dairy"],["Skip / General","default"]].map(([i,x])=>e.jsx("button",{onClick:()=>m(x),className:P("rounded-xl border px-3 py-2.5 text-sm font-semibold text-left bg-white bk-press",d===x?"border-brand-600 ring-2 ring-brand-500/30 text-brand-700":"border-slate-200 text-slate-600"),children:i},x))}),e.jsx("p",{className:"text-[11px] text-slate-400 mt-1",children:d==="dairy"?"Opens Khata → Daily Supply: tap once per customer, bill the month in one go.":"We add sample items with the right GST rates; change or delete them anytime."})]}),e.jsxs("div",{children:[e.jsx("span",{className:"block text-xs font-semibold text-slate-500 mb-1",children:"GST registered?"}),e.jsxs("div",{className:"flex rounded-xl bg-slate-200/70 p-0.5",children:[e.jsx("button",{onClick:()=>{g(!1),h("")},className:P("flex-1 rounded-[10px] py-2 text-sm font-bold",p?"text-slate-500":"bg-white text-brand-700 shadow-sm"),children:"No (Simple bills)"}),e.jsx("button",{onClick:()=>g(!0),className:P("flex-1 rounded-[10px] py-2 text-sm font-bold",p?"bg-white text-brand-700 shadow-sm":"text-slate-500"),children:"Yes (Add GSTIN)"})]})]}),p&&e.jsxs(e.Fragment,{children:[e.jsx(_,{label:"GSTIN",value:w,placeholder:"22AAAAA0000A1Z5",onChange:i=>h(i.target.value.toUpperCase())}),C&&e.jsxs("p",{className:"text-xs text-emerald-700 font-semibold -mt-2",children:["State: ",C]})]}),!p&&e.jsx(Ve,{value:a.state,onChange:i=>U({...a,state:i})})]}),e.jsx("div",{className:"p-3 safe-b border-t border-slate-200 bg-white",children:e.jsx(j,{className:"w-full",disabled:!y.trim(),onClick:()=>f(),children:"Start Using BizKhata"})})]})}function tt(){const n=B(),[r,a]=v.useState(n.business.template),[s,o]=v.useState(""),t=ln(r),l=n.items.filter(c=>c.source===r).length;return e.jsxs("div",{className:"p-4 space-y-3 pb-32",children:[e.jsx("h1",{className:"text-2xl font-extrabold",children:"Business template"}),e.jsx("p",{className:"text-sm text-slate-500",children:"Pick your kind of business to add its sample items (name, unit, HSN, GST)."}),e.jsx(Un,{value:r,onPick:c=>{a(c),o("")}}),t&&e.jsxs("div",{className:"fixed bottom-16 inset-x-0 bg-white border-t border-slate-200 p-3 space-y-2 z-30",children:[e.jsxs("div",{className:"text-sm",children:[e.jsx("b",{children:t.name})," — ",t.description]}),s&&e.jsx("div",{className:"text-sm text-brand-700 font-semibold",children:s}),e.jsxs("div",{className:"flex gap-2",children:[l>0&&e.jsx(j,{kind:"danger",onClick:async()=>{await le(`Remove the ${l} sample items of this template?`)&&(se(c=>cn(c,t.id)),o("Removed."))},children:"Remove samples"}),e.jsx(j,{className:"flex-1",disabled:!t.items.length,onClick:()=>{let c=0;se(d=>{const m=we(d,t.id);return c=m.added,m.data}),o(c?`${c} items added.`:"Already added.")},children:t.items.length?`Add ${t.items.length} items`:"No sample items"})]})]})]})}async function Hn(n,r,a){if(H.isNativePlatform()){const o=[];for(const t of n)o.push((await G.writeFile({path:t.name,data:t.text,directory:W.Cache,encoding:"utf8"})).uri);return await F.share({title:"BizKhata files",text:r,files:o,dialogTitle:"Send to CA"}),"Shared."}for(const o of n){const t=URL.createObjectURL(new Blob([o.text],{type:o.mime})),l=document.createElement("a");l.href=t,l.download=o.name,l.click(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}const s=(a||"").replace(/\D/g,"").slice(-10);return window.open(`https://wa.me/${s.length===10?"91"+s:""}?text=${encodeURIComponent(r)}`,"_blank"),`${n.length} files downloaded; WhatsApp opened with the message.`}function at(){const n=B(),r=Y(n),a=r.b,[s,o]=v.useState("store"),[t,l]=v.useState(""),[c,d]=v.useState(!1),[m,p]=v.useState(!1),[g,y]=v.useState(!1),[b,w]=v.useState(!1),h=async(u,k,M,ne)=>{var de;try{if(H.isNativePlatform()){const q=await G.writeFile({path:u,data:M,directory:W.Cache,...k.startsWith("text")?{encoding:"utf8"}:{}});await F.share({title:u,text:ne,url:q.uri}),l("Shared.")}else{const q=URL.createObjectURL(new Blob([M],{type:k})),te=document.createElement("a");te.href=q,te.download=u,te.click(),setTimeout(()=>URL.revokeObjectURL(q),2e3),l("File downloaded.")}U({...n.business,storeStats:{...n.business.storeStats||{orders:{},adds:{},hearts:{},shares:0},shares:(((de=n.business.storeStats)==null?void 0:de.shares)||0)+1}})}catch(q){l(String(q.message||q))}},C=(a.name||"store").replace(/[^\w]+/g,"_"),f=r.items,i=async()=>{await nn();const u=bn(a,r.items),k=`${C}_catalog.pdf`;try{if(H.isNativePlatform()){const M=await G.writeFile({path:k,data:u.output("datauristring").split(",")[1],directory:W.Cache});await F.share({title:k,text:me(a,r.items),url:M.uri}),l("Shared.")}else u.save(k),l("PDF downloaded.")}catch(M){l(String(M.message||M))}},x=async()=>{const u=me(a,r.items);try{H.isNativePlatform()?await F.share({text:u}):window.open("https://wa.me/?text="+encodeURIComponent(u),"_blank")}catch{}},N=n.store??ve(n),S=u=>jn(n.business,N.items,N.settings,{only:u,waCatalog:n.business.waCatalog}),E=()=>h(`${C}_store.html`,"text/html",S(),`🛍 ${a.name||"Our store"} — open this to see our products, add to cart, buy and pay online`),R=async u=>{const k=N.items.find(ne=>ne.id===u);if(!k)return;const M=`🛍 *${k.name}*${N.settings.showPrices&&k.price>0?`
${k.discountPrice>0&&k.discountPrice<k.price?`₹${k.discountPrice} (was ₹${k.price})`:`₹${k.price}`}`:""}${k.shortDesc?`
${k.shortDesc}`:""}

Open the attached page to view it, add to cart, buy and pay — ${a.name||""}`;await h(`${C}_${k.name.replace(/[^\w]+/g,"_").slice(0,30)}.html`,"text/html",S([u]),M)},D=[!a.storeTagline&&"tagline",!O(a)&&"WhatsApp number",!r.items.some(u=>u.photo)&&"product photos",!a.storeHours&&"business hours",!a.logo&&"logo (More → Company details)",!(/^[\w.\-_]{2,}@[A-Za-z]{2,}$/.test((a.upi||"").trim())||a.acNo)&&"UPI ID or bank account (My Store → Settings → Payment options) — until then customers can only pay on delivery"].filter(Boolean);return e.jsxs("div",{className:"p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:"w-10 h-10 rounded-xl bg-teal-600 text-white grid place-items-center overflow-hidden shrink-0",children:a.logo?e.jsx("img",{src:a.logo,alt:"",className:"w-full h-full object-contain bg-white"}):"🏪"}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsx("div",{className:"font-extrabold truncate leading-tight",children:a.name||"My Store"}),e.jsxs("div",{className:"text-[11px] text-slate-500",children:[f.filter(u=>u.stock>0).length," in stock · ",f.length," products"]})]}),e.jsx("button",{onClick:()=>p(!m),className:"w-9 h-9 rounded-xl border border-slate-200 bg-white text-lg bk-press","aria-label":"Share",children:"⋯"})]}),e.jsx("div",{className:"flex gap-1.5 overflow-x-auto",children:[["store","Store"],["items","Edit"],["analytics","Analytics"],["settings","Settings"]].map(([u,k])=>e.jsx("button",{onClick:()=>o(u),className:P("px-3.5 py-1.5 rounded-full text-sm font-semibold border whitespace-nowrap bk-press",s===u?"bg-teal-600 text-white border-teal-600":"bg-white text-slate-600 border-slate-200"),children:k},u))}),m&&e.jsxs(T,{className:"p-2 grid grid-cols-2 gap-2",children:[e.jsx(j,{onClick:i,children:"📄 Catalog PDF"}),e.jsx(j,{kind:"soft",onClick:x,children:"💬 WhatsApp text"}),e.jsx(j,{kind:"soft",onClick:E,children:"🌐 Store website file"}),e.jsx(j,{kind:"soft",onClick:()=>{p(!1),y(!0)},children:"👁 See it as a customer"}),e.jsx(j,{kind:"soft",onClick:()=>{p(!1),w(!0)},children:"🛍 WhatsApp Business catalogue"}),e.jsx(j,{kind:"ghost",onClick:()=>d(!0),children:"🎨 Offer status"})]}),t&&e.jsx("p",{className:"text-sm text-center text-brand-700 font-semibold",children:t}),e.jsx(Kn,{open:c,onClose:()=>d(!1)}),s==="store"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(j,{onClick:E,children:"🌐 Share store"}),e.jsx(j,{kind:"soft",onClick:()=>y(!0),children:"👁 Customer view"})]}),e.jsx("p",{className:"text-[11px] text-slate-500",children:"This is your view. Customers open the shared page like a shopping website: they add to cart, buy and pay by UPI, bank transfer or cash on delivery (you choose in Settings), and the order reaches you on WhatsApp."}),e.jsx(Gn,{onShareOne:R})]}),e.jsx(Pn,{open:g,onClose:()=>y(!1),html:g?S():""}),e.jsx(Tn,{open:b,onClose:()=>w(!1),products:N.items}),s==="items"&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(j,{onClick:i,children:"📄 Catalog PDF"}),e.jsx(j,{kind:"soft",onClick:E,children:"🌐 Website file"})]}),D.length>0&&e.jsxs("p",{className:"text-xs text-amber-700 font-semibold",children:["To finish: add ",D.join(", "),"."]}),e.jsx(Bn,{})]}),s==="analytics"&&e.jsx(Wn,{}),s==="settings"&&e.jsx(Mn,{})]})}function Gn({onShareOne:n}){const r=B(),a=Y(r),s=a.b,o=a.items,[t,l]=v.useState(""),[c,d]=v.useState("All"),[m,p]=v.useState(!1),[g,y]=v.useState(!1),[b,w]=v.useState("default"),[h,C]=v.useState("grid"),f=[...new Set(o.map(u=>u.category||"Products"))],i=s.storeColor||"#0891b2",x=s.storeShowPrice!==!1,N=o.filter(u=>(c==="All"||(u.category||"Products")===c)&&(!m||u.stock>0)&&(!g||u.featured)&&(!t||(u.name+(u.description||"")).toLowerCase().includes(t.toLowerCase()))).sort((u,k)=>b==="low"?u.rate-k.rate:b==="high"?k.rate-u.rate:+!!k.featured-+!!u.featured),S=o.filter(u=>u.featured),E=u=>n==null?void 0:n(u),R=s.address?`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([s.address,s.city].filter(Boolean).join(" "))}`:"",D=({i:u,big:k})=>e.jsxs(T,{className:P("overflow-hidden flex flex-col",h==="list"&&!k&&"flex-row",k&&"w-44 shrink-0"),children:[e.jsxs("div",{className:P("relative bg-slate-100 shrink-0",h==="list"&&!k?"w-28":"w-full aspect-square"),children:[u.photo?e.jsx("img",{src:u.photo,alt:"",className:"w-full h-full object-cover"}):e.jsx("div",{className:"w-full h-full min-h-24 grid place-items-center text-3xl",children:"📦"}),u.featured&&e.jsx("span",{className:"absolute top-1.5 right-1.5 bg-amber-400 text-white text-[11px] font-bold rounded-md px-1.5",children:"⭐"})]}),e.jsxs("div",{className:"p-2.5 flex flex-col gap-1 flex-1 min-w-0",children:[e.jsx("div",{className:"font-bold leading-tight text-sm line-clamp-2",children:u.name}),e.jsxs("div",{className:"font-extrabold text-sm",style:{color:i},children:[x?A(u.rate):"Ask for price",x&&u.unit&&e.jsxs("span",{className:"text-[11px] font-medium text-slate-400",children:[" /",u.unit]})]}),u.description&&e.jsx("div",{className:"text-[11px] text-slate-500 line-clamp-2",children:u.description}),e.jsxs("div",{className:"mt-auto flex items-center gap-1.5",children:[u.stock<=0&&e.jsx("span",{className:"text-[11px] font-bold text-rose-600 flex-1",children:"Out of stock"}),e.jsx("button",{onClick:()=>E(u.id),className:"flex-1 rounded-lg bg-emerald-500 text-white text-[13px] font-bold py-1.5 bk-press","aria-label":`Share ${u.name}`,children:"📤 Share"})]})]})]});return e.jsxs("div",{className:"space-y-3 -mx-1",children:[e.jsxs("div",{className:"rounded-2xl overflow-hidden text-white text-center",style:{background:s.storeBanner?`linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)), url(${s.storeBanner}) center/cover`:`linear-gradient(135deg, ${i}, ${i}cc)`},children:[s.storeAnnounce&&e.jsxs("div",{className:"text-[11px] font-semibold py-1.5 bg-black/25",children:["🔔 ",s.storeAnnounce]}),e.jsxs("div",{className:"px-4 py-5",children:[s.logo?e.jsx("img",{src:s.logo,alt:"",className:"w-14 h-14 rounded-2xl bg-white object-contain mx-auto mb-2"}):e.jsx("div",{className:"w-14 h-14 rounded-2xl bg-white/20 grid place-items-center text-2xl mx-auto mb-2",children:"🏪"}),e.jsx("div",{className:"text-xl font-extrabold",children:s.name||"Our store"}),s.storeTagline&&e.jsx("div",{className:"text-sm opacity-90",children:s.storeTagline}),s.storeHours&&e.jsxs("div",{className:"inline-block mt-2 text-[11px] bg-white/20 rounded-full px-3 py-1",children:["⏱ ",s.storeHours]})]})]}),e.jsxs("div",{className:"flex gap-2 overflow-x-auto",children:[s.phone&&e.jsx("a",{href:`tel:${s.phone}`,className:"px-3 py-1.5 rounded-full border border-slate-200 bg-white text-sm font-semibold whitespace-nowrap",children:"📞 Call"}),O(s)&&e.jsx("a",{href:`https://wa.me/91${O(s)}`,target:"_blank",rel:"noreferrer",className:"px-3 py-1.5 rounded-full bg-emerald-500 text-white text-sm font-semibold whitespace-nowrap",children:"💬 WhatsApp"}),R&&e.jsx("a",{href:R,target:"_blank",rel:"noreferrer",className:"px-3 py-1.5 rounded-full border border-slate-200 bg-white text-sm font-semibold whitespace-nowrap",children:"📍 Directions"}),s.gstin&&e.jsx("span",{className:"px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold whitespace-nowrap",children:"✓ GST Registered"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"text-xs text-slate-500 flex-1",children:[o.length," Products · ",o.filter(u=>u.stock>0).length," In Stock"]}),e.jsx("button",{onClick:()=>C("grid"),className:P("w-8 h-8 rounded-lg grid place-items-center",h==="grid"?"bg-teal-600 text-white":"bg-white border border-slate-200"),"aria-label":"Grid",children:"▦"}),e.jsx("button",{onClick:()=>C("list"),className:P("w-8 h-8 rounded-lg grid place-items-center",h==="list"?"bg-teal-600 text-white":"bg-white border border-slate-200"),"aria-label":"List",children:"☰"})]}),e.jsx("input",{value:t,onChange:u=>l(u.target.value),placeholder:"Search products…",className:"w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-[16px]"}),e.jsxs("div",{className:"flex items-center gap-2 text-sm overflow-x-auto",children:[e.jsxs("select",{value:b,onChange:u=>w(u.target.value),className:"rounded-lg border border-slate-200 bg-white px-2 py-1.5",children:[e.jsx("option",{value:"default",children:"Sort by"}),e.jsx("option",{value:"low",children:"Price: low → high"}),e.jsx("option",{value:"high",children:"Price: high → low"})]}),e.jsx("button",{onClick:()=>p(!m),className:P("px-3 py-1.5 rounded-lg border whitespace-nowrap",m?"bg-teal-600 text-white border-teal-600":"bg-white border-slate-200"),children:"✓ In Stock Only"}),e.jsx("button",{onClick:()=>y(!g),className:P("px-3 py-1.5 rounded-lg border whitespace-nowrap",g?"bg-teal-600 text-white border-teal-600":"bg-white border-slate-200"),children:"☆ Featured Only"})]}),e.jsxs("div",{className:"flex gap-2 text-xs font-bold",children:[e.jsxs("span",{className:"px-2.5 py-1 rounded-full bg-slate-100",children:[o.length," TOTAL"]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700",children:[o.filter(u=>u.stock>0).length," IN STOCK"]}),e.jsxs("span",{className:"px-2.5 py-1 rounded-full bg-amber-50 text-amber-700",children:[S.length," FEATURED"]})]}),S.length>0&&!t&&c==="All"&&!g&&e.jsxs("div",{children:[e.jsx("div",{className:"font-extrabold text-sm mb-1.5",children:"⭐ Featured"}),e.jsx("div",{className:"flex gap-2 overflow-x-auto pb-1",children:S.map(u=>e.jsx(D,{i:u,big:!0},u.id))})]}),e.jsx("div",{className:"flex gap-2 overflow-x-auto pb-1",children:["All",...f].map(u=>e.jsxs("button",{onClick:()=>d(u),className:P("px-3 py-1.5 rounded-full text-sm font-semibold border whitespace-nowrap bk-press",c===u?"text-white border-transparent":"bg-white border-slate-200 text-slate-600"),style:c===u?{background:i}:void 0,children:[u,u!=="All"?` (${o.filter(k=>(k.category||"Products")===u).length})`:""]},u))}),N.length===0?e.jsx(T,{className:"p-6 text-center text-slate-400",children:o.length===0?"Add items in the Edit tab.":"Nothing matches."}):e.jsx("div",{className:h==="grid"?"grid grid-cols-2 gap-2":"space-y-2",children:N.map(u=>e.jsx(D,{i:u},u.id))})]})}function Wn(){const n=B(),r=Y(n),a=n.business.storeStats||{orders:{},adds:{},hearts:{},shares:0},s=d=>Object.values(d).reduce((m,p)=>m+p,0),o=r.items,t=o.map(d=>({i:d,score:(a.orders[d.id]||0)*3+(a.adds[d.id]||0)+(a.hearts[d.id]||0)})).filter(d=>d.score>0).sort((d,m)=>m.score-d.score).slice(0,6),l=[["Banner",!!r.b.storeBanner],["Logo",!!n.business.logo],["Tagline",!!r.b.storeTagline],["WhatsApp number",!!O(r.b)],["Business hours",!!r.b.storeHours],["Products added",o.length>0],["Product photos",o.some(d=>d.photo)],["Featured product",o.some(d=>d.featured)]],c=l.filter(d=>d[1]).length;return e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[["Products",o.length],["Orders started",s(a.orders)],["Added to cart",s(a.adds)],["Favourites",s(a.hearts)],["Times shared",a.shares]].map(([d,m])=>e.jsxs(T,{className:"p-3",children:[e.jsx("div",{className:"text-xs text-slate-500",children:d}),e.jsx("div",{className:"text-2xl font-extrabold tabular-nums",children:m})]},String(d)))}),e.jsxs(T,{className:"p-3",children:[e.jsxs("div",{className:"font-bold text-sm mb-2",children:["Store setup · ",c,"/",l.length]}),e.jsx("div",{className:"h-2 rounded-full bg-slate-100 overflow-hidden mb-2",children:e.jsx("div",{className:"h-full bg-teal-600",style:{width:`${c/l.length*100}%`}})}),e.jsx("div",{className:"grid grid-cols-2 gap-1 text-sm",children:l.map(([d,m])=>e.jsxs("div",{className:m?"text-emerald-700":"text-slate-400",children:[m?"✓":"○"," ",d]},d))})]}),e.jsxs(T,{className:"p-3",children:[e.jsx("div",{className:"font-bold text-sm mb-1",children:"Most wanted items"}),t.length===0?e.jsx("p",{className:"text-sm text-slate-400",children:"Nothing yet — orders and favourites show up here."}):t.map(d=>e.jsxs("div",{className:"flex text-sm py-1",children:[e.jsx("span",{className:"flex-1 truncate",children:d.i.name}),e.jsxs("span",{className:"text-slate-500 tabular-nums",children:[a.orders[d.i.id]||0," orders · ",a.adds[d.i.id]||0," carts · ",a.hearts[d.i.id]||0," ♥"]})]},d.i.id))]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Counts are kept on this phone from what happens in this app's store view and shares."})]})}function rt(){const n=B(),r=n.business,[a,s]=v.useState("month"),[o,t]=v.useState(""),[l,c]=v.useState({}),d=v.useMemo(()=>On(n,a),[n,a]),m=h=>l[h]!==!1,p=d.filter(h=>m(h.name)),g=Pe(n,$(a).from,$(a).to),y=`Hello ${r.caName||"Sir/Madam"}, please find the ${$(a).label} accounts of ${r.name||"our shop"}: ${p.map(h=>h.label).join(", ")}.`,b=async()=>{try{t(await Hn(p,y,r.caPhone))}catch(h){t(String((h==null?void 0:h.message)||h))}},w=()=>{window.location.href=`mailto:${r.caEmail||""}?subject=${encodeURIComponent(`${r.name} — ${$(a).label} accounts`)}&body=${encodeURIComponent(y+`

(Attach the files you just saved.)`)}`};return e.jsxs("div",{className:"p-4 space-y-3 pb-8",children:[e.jsx("h1",{className:"text-2xl font-extrabold",children:"Share to CA"}),e.jsx("p",{className:"text-sm text-slate-500",children:"Send your sales, purchases and GST to your accountant in one tap."}),e.jsxs(T,{className:"p-4 space-y-3",children:[e.jsx(_,{label:"CA / accountant name",value:r.caName||"",onChange:h=>U({...r,caName:h.target.value})}),e.jsx(_,{label:"CA WhatsApp number",inputMode:"tel",value:r.caPhone||"",onChange:h=>U({...r,caPhone:h.target.value})}),e.jsx(_,{label:"CA email",inputMode:"email",value:r.caEmail||"",onChange:h=>U({...r,caEmail:h.target.value})})]}),e.jsx(Je,{value:a,onChange:s,options:[["month","This month"],["lastMonth","Last month"],["quarter","Quarter"],["fy","This FY"],["all","All"]]}),e.jsxs(T,{className:"p-4",children:[e.jsxs("div",{className:"text-sm text-slate-500",children:["GST for ",$(a).label]}),e.jsxs("div",{className:"flex justify-between mt-1",children:[e.jsx("span",{children:"Output tax"}),e.jsx("b",{children:A(g.outputTax)})]}),e.jsxs("div",{className:"flex justify-between",children:[e.jsx("span",{children:"Input tax"}),e.jsx("b",{children:A(g.inputTax)})]}),e.jsxs("div",{className:"flex justify-between text-lg mt-1",children:[e.jsx("span",{children:"Net payable"}),e.jsx("b",{className:"text-amber-600",children:A(g.net)})]})]}),e.jsxs(T,{className:"p-4 space-y-2",children:[e.jsx("b",{className:"text-sm",children:"Files"}),d.map(h=>e.jsxs("label",{className:"flex items-center gap-3 text-sm",children:[e.jsx("input",{type:"checkbox",checked:m(h.name),onChange:C=>c({...l,[h.name]:C.target.checked})}),e.jsx("span",{className:"flex-1",children:h.label}),e.jsx("span",{className:"text-xs text-slate-400",children:h.name.split(".").pop()})]},h.name))]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs(j,{disabled:!p.length,onClick:b,children:["💬 Send ",p.length," files"]}),e.jsx(j,{kind:"soft",disabled:!r.caEmail,onClick:w,children:"✉ Email"})]}),o&&e.jsx("p",{className:"text-sm text-center text-brand-700 font-semibold",children:o}),e.jsx("p",{className:"text-xs text-slate-400",children:"The accounting XML imports into most accounting software (Import → Vouchers). Ask your CA to create ledgers named Sales, Purchase, Output/Input CGST, SGST, IGST once."})]})}function st(){const n=B(),r=n.sync,[a,s]=v.useState(""),[o,t]=v.useState(""),[l,c]=v.useState("My phone"),[d,m]=v.useState(!1),[p,g]=v.useState(""),y=async h=>{m(!0),g("");try{g(await h())}catch(C){g(String((C==null?void 0:C.message)||C))}finally{m(!1)}},b=h=>h?new Date(h).toLocaleString():"never";if(r)return e.jsxs("div",{className:"p-4 space-y-3",children:[e.jsx("h1",{className:"text-2xl font-extrabold",children:"PC sync"}),e.jsxs(T,{className:"p-4 space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500"}),e.jsxs("b",{children:["Connected to ",r.hostName]})]}),e.jsxs("div",{className:"text-sm text-slate-500",children:[r.url.replace(/^https?:\/\//,"")," · as ",r.role||"device",' · "',r.deviceName,'"']}),e.jsxs("div",{className:"text-sm text-slate-500",children:["Last sync: ",b(r.lastAt)]}),r.lastError&&e.jsx("div",{className:"text-sm text-rose-600 font-semibold",children:r.lastError})]}),e.jsx(j,{className:"w-full",disabled:d,onClick:()=>y(async()=>{const h=await rn();return`Synced: ${h.pushed?"sent your changes, ":""}${h.invoices} bills, ${h.parties} parties, ${h.items} items from the PC.`}),children:d?"Syncing…":"🔄 Sync now"}),e.jsx(j,{kind:"soft",className:"w-full",disabled:d,onClick:()=>y(async()=>(await K()).message),children:"🔎 Check latest backup / data"}),e.jsx(Yn,{}),p&&e.jsx("p",{className:"text-sm text-center font-semibold text-brand-700",children:p}),e.jsx("p",{className:"text-xs text-slate-400",children:"Each phone company is linked to one PC company — any of them, open on the PC or not. The company the PC has open syncs live; another company syncs through its stored copy on the PC, so avoid switching that company on the PC while a sync runs."}),e.jsx("p",{className:"text-xs text-slate-400",children:"Bills, payments, parties and stock you make here go to the PC; the PC's bills, parties and stock come here. Keep BizKhata open on the PC. The phone also syncs by itself when you open the app and after you save a bill."}),e.jsx(j,{kind:"danger",className:"w-full",onClick:async()=>{await le("Disconnect from the PC? Your data stays on the phone.")&&ze()},children:"Disconnect"})]});const w=Oe();return e.jsxs("div",{className:"p-4 space-y-3",children:[e.jsx("h1",{className:"text-2xl font-extrabold",children:"Connect to PC"}),w&&e.jsxs(T,{className:"p-4 space-y-2",children:[e.jsxs("div",{className:"font-semibold",children:["This phone is already paired with ",w.hostName]}),e.jsx("div",{className:"text-xs text-slate-500",children:"All your companies can use the same pairing — no new PIN."}),e.jsxs(j,{className:"w-full",disabled:d,onClick:()=>y(async()=>{const h=await sn(),C=await K();return`Linked to ${h}. ${C.message}`}),children:["Connect this company (",w.hostName,")"]}),e.jsx("button",{className:"text-xs text-slate-500 underline",onClick:()=>{$e(),g("Pairing forgotten on this phone.")},children:"Forget this pairing"})]}),e.jsxs("p",{className:"text-sm text-slate-500",children:["Use the same shop on your computer and phone. On the PC open BizKhata → Settings → Multi-device → start, then enter what it shows under ",e.jsx("b",{children:"BizKhata phone app"}),", plus a PIN."]}),e.jsxs(T,{className:"p-4 space-y-3",children:[e.jsx(_,{label:"PC address (like 192.168.1.5:5123)",value:a,onChange:h=>s(h.target.value.trim()),inputMode:"url",placeholder:"192.168.1.5:5123"}),e.jsx(_,{label:"6-digit PIN",value:o,inputMode:"numeric",onChange:h=>t(h.target.value.replace(/\D/g,"").slice(0,6))}),e.jsx(_,{label:"Name of this phone",value:l,onChange:h=>c(h.target.value)})]}),e.jsx(j,{kind:"soft",className:"w-full",disabled:d,onClick:()=>y(async()=>{const h=await on(),C=h?$n(h):null;if(!C)throw new Error(h?"That QR is not a BizKhata PC pairing code.":"No QR scanned.");return s(C.addr),t(C.pin),await he(C.addr,C.pin,l.trim()||"My phone"),(await K()).message}),children:"📷 Scan PC QR"}),e.jsx(j,{className:"w-full",disabled:d||!a||o.length<6,onClick:()=>y(async()=>(await he(a,o,l.trim()||"My phone"),(await K()).message)),children:d?"Connecting…":"Connect and sync"}),p&&e.jsx("p",{className:"text-sm text-center font-semibold text-rose-600",children:p}),e.jsx("p",{className:"text-xs text-slate-400",children:"Both devices must be on the same Wi-Fi (or the phone on the PC's hotspot). The PIN role decides what the phone may do: Sales PIN = bills only; Admin PIN = everything."})]})}function Yn(){const n=B(),r=n.sync,[a,s]=v.useState(null),[o,t]=v.useState("");return v.useEffect(()=>{r&&Ze(r.url,r.token).then(s).catch(l=>t(String((l==null?void 0:l.message)||l)))},[r==null?void 0:r.url,r==null?void 0:r.token]),r?!a||!a.companies.length?e.jsx("p",{className:"text-xs text-slate-400",children:o||"Linked to the PC’s open company."}):e.jsxs(T,{className:"p-3 space-y-2",children:[e.jsx("div",{className:"text-sm font-semibold",children:"Linked PC company"}),e.jsx("select",{value:r.pcCompanyId||a.id,onChange:l=>en(l.target.value),className:"w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-[16px]",children:a.companies.map(l=>e.jsxs("option",{value:l.id,children:[l.name||l.id,l.id===a.id?" (open on the PC)":""]},l.id))}),e.jsx("div",{className:"text-xs text-slate-500",children:(r.pcCompanyId||a.id)===a.id?"Syncs live with the PC’s open company.":"Not open on the PC: syncs through its stored copy."})]}):null}function Kn({open:n,onClose:r}){const a=B(),[s,o]=v.useState("Special Offer"),[t,l]=v.useState([]),[c,d]=v.useState(""),[m,p]=v.useState(!1),g=b=>l(w=>w.includes(b)?w.filter(h=>h!==b):w.length>=5?w:[...w,b]),y=async()=>{p(!0);try{const b=t.map(w=>a.items.find(h=>h.id===w)).filter(Boolean).map(w=>({name:w.name,rate:w.rate,unit:w.unit}));d(await tn(await an(a.business,s.trim(),b),"offer-status.png",`${a.business.name||""} — ${s}`))}catch{d("")}p(!1)};return e.jsx(Q,{open:n,onClose:r,title:"Offer status poster",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx(_,{label:"Heading",value:s,onChange:b=>o(b.target.value),placeholder:"Diwali Offer · Sale · New stock"}),e.jsxs("div",{className:"text-xs font-semibold text-slate-500",children:["Pick up to 5 items (",t.length,"/5)"]}),e.jsx("div",{className:"space-y-1.5 max-h-72 overflow-auto",children:a.items.map(b=>e.jsxs("button",{onClick:()=>g(b.id),className:P("w-full text-left rounded-xl border px-3 py-2 flex items-center gap-3 bk-press",t.includes(b.id)?"border-brand-500 bg-brand-50":"border-slate-200 bg-white"),children:[e.jsx("span",{className:"flex-1 truncate font-semibold",children:b.name}),e.jsx("span",{className:"tabular-nums text-sm",children:A(b.rate)}),e.jsx("span",{children:t.includes(b.id)?"✅":"○"})]},b.id))}),e.jsx(j,{className:"w-full",disabled:!t.length||m,onClick:y,children:m?"Making…":"Make poster & share"}),c&&e.jsx("p",{className:"text-center text-sm font-semibold text-emerald-700",children:c})]})})}export{st as ConnectPC,nt as FirstRun,xe as Logo,at as MyStore,rt as ShareToCA,Qn as TRADES,tt as TemplatesScreen};
